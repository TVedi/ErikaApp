import "server-only";
import { formatDay } from "@/lib/coaching/dates";
import {
  getInquiry,
  getInquiryByCustomer,
  moveInquiry,
  type Inquiry,
  type InquiryStatus,
} from "@/lib/coaching/inquiries";
import { isMonthlyService } from "@/lib/coaching/monthly-services";
import {
  sendCanceled,
  sendReviewPaid,
  sendSubscriptionNotice,
  sendUnmatchedPayment,
  sendWelcome,
  type Subject,
} from "@/lib/email/coaching";
import { attempt } from "@/lib/email/mailer";
import { TECHNIQUE_REVIEW } from "@/lib/marketing/technique-review-payment";

/** The parts of Stripe's messages this site reads. */
export type StripeEvent = {
  type: string;
  livemode: boolean;
  data: { object: unknown; previous_attributes?: unknown };
};

type CheckoutSession = {
  client_reference_id: string | null;
  customer: string | null;
  customer_details: { email: string | null; name: string | null } | null;
  metadata: Record<string, string> | null;
  payment_status: string;
};

type Subscription = {
  customer: string;
  cancel_at: number | null;
  cancel_at_period_end: boolean;
  /** Older API versions keep the end of the paid month here, newer ones on the items. */
  current_period_end?: number;
  items?: { data?: { current_period_end?: number }[] };
};

type Invoice = {
  customer: string | null;
  customer_email: string | null;
  customer_name: string | null;
  amount_due: number;
  currency: string;
  attempt_count: number;
  billing_reason: string | null;
};

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

/** Stripe repeats a message until it gets a good answer, so a failed letter goes out later. */
class LetterNotSent extends Error {}

function customerUrl(customer: string | null, livemode: boolean): string {
  const base = `https://dashboard.stripe.com${livemode ? "" : "/test"}`;
  return customer ? `${base}/customers/${customer}` : `${base}/payments`;
}

function subjectOf(
  inquiry: Inquiry | null,
  customer: string | null,
  livemode: boolean,
  known: { name?: string | null; email?: string | null } = {}
): Subject {
  return {
    inquiry,
    customerName: known.name ?? "",
    customerEmail: known.email ?? "",
    customerUrl: customerUrl(customer, livemode),
  };
}

/** The first payment of a Technique Review or a monthly program. */
async function onPaid(session: CheckoutSession, livemode: boolean): Promise<void> {
  const service = session.metadata?.service;
  if (service !== TECHNIQUE_REVIEW && !isMonthlyService(service)) return;
  if (session.payment_status === "unpaid") return; // a slow payment method: another message follows

  const id = session.client_reference_id ?? "";
  const inquiry = UUID.test(id) ? await getInquiry(id) : null;
  if (!inquiry) {
    const subject = subjectOf(null, session.customer, livemode, session.customer_details ?? {});
    if (!(await sendUnmatchedPayment(subject))) throw new LetterNotSent("unmatched payment");
    return;
  }

  const moved = await moveInquiry(inquiry.id, ["new", "accepted", "declined"], "paid", {
    ...(isMonthlyService(service) ? { service_interest: service } : {}),
    ...(session.customer ? { stripe_customer_id: session.customer } : {}),
  });
  if (!moved) return; // the letter has already gone out

  const sent = isMonthlyService(service)
    ? await sendWelcome(inquiry, service)
    : await sendReviewPaid(inquiry);
  if (!sent) {
    await moveInquiry(inquiry.id, ["paid"], inquiry.status as InquiryStatus);
    throw new LetterNotSent("letter after payment");
  }
}

function willEnd(subscription: Partial<Subscription>): boolean {
  return Boolean(subscription.cancel_at) || Boolean(subscription.cancel_at_period_end);
}

function endOf(subscription: Subscription): Date | null {
  const seconds =
    subscription.cancel_at ??
    subscription.items?.data?.[0]?.current_period_end ??
    subscription.current_period_end;
  return seconds ? new Date(seconds * 1000) : null;
}

/** A cancellation takes effect at the end of the paid month. It can be undone until then. */
async function onSubscriptionUpdated(
  subscription: Subscription,
  previous: Partial<Subscription>,
  livemode: boolean
): Promise<void> {
  const before = willEnd({ ...subscription, ...previous });
  const now = willEnd(subscription);
  if (before === now) return;

  const inquiry = await getInquiryByCustomer(subscription.customer);
  const subject = subjectOf(inquiry, subscription.customer, livemode);
  const end = endOf(subscription);
  const date = end ? formatDay(end) : "the end of the paid month";

  if (!now) {
    if (inquiry && !(await moveInquiry(inquiry.id, ["canceled"], "paid"))) return;
    await attempt("resumed notice", () => sendSubscriptionNotice("resumed", subject));
    return;
  }

  if (inquiry) {
    if (!(await moveInquiry(inquiry.id, ["paid"], "canceled"))) return;
    if (!(await sendCanceled(inquiry, date))) {
      await moveInquiry(inquiry.id, ["canceled"], "paid");
      throw new LetterNotSent("cancellation letter");
    }
  }
  await attempt("canceled notice", () => sendSubscriptionNotice("canceled", subject, { date }));
}

/** A subscription that stopped at once. One that ran to its end was reported when it was canceled. */
async function onSubscriptionDeleted(
  subscription: Subscription,
  livemode: boolean
): Promise<void> {
  if (willEnd(subscription)) return;
  const inquiry = await getInquiryByCustomer(subscription.customer);
  if (inquiry && !(await moveInquiry(inquiry.id, ["paid"], "canceled"))) return;
  const subject = subjectOf(inquiry, subscription.customer, livemode);
  await attempt("ended notice", () => sendSubscriptionNotice("ended", subject));
}

/** Only the first failed try of a monthly payment. Stripe repeats the charge itself. */
async function onPaymentFailed(invoice: Invoice, livemode: boolean): Promise<void> {
  if (invoice.billing_reason !== "subscription_cycle" || invoice.attempt_count !== 1) return;
  const inquiry = invoice.customer ? await getInquiryByCustomer(invoice.customer) : null;
  const amount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: invoice.currency.toUpperCase(),
  }).format(invoice.amount_due / 100);
  const subject = subjectOf(inquiry, invoice.customer, livemode, {
    name: invoice.customer_name,
    email: invoice.customer_email,
  });
  if (!(await sendSubscriptionNotice("failed", subject, { amount }))) {
    throw new LetterNotSent("failed payment notice");
  }
}

/** Throws when the message should come again. */
export async function handleStripeEvent(event: StripeEvent): Promise<void> {
  const { object, previous_attributes: previous } = event.data;
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded":
      return onPaid(object as CheckoutSession, event.livemode);
    case "customer.subscription.updated":
      return onSubscriptionUpdated(
        object as Subscription,
        (previous ?? {}) as Partial<Subscription>,
        event.livemode
      );
    case "customer.subscription.deleted":
      return onSubscriptionDeleted(object as Subscription, event.livemode);
    case "invoice.payment_failed":
      return onPaymentFailed(object as Invoice, event.livemode);
  }
}
