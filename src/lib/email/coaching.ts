import "server-only";
import { emails } from "@/content/copy";
import {
  canceledMessage,
  programName,
  recipientOf,
  reviewPaidMessage,
  subjects,
  welcomeMessage,
  type Recipient,
} from "@/lib/coaching/letters";
import type { Inquiry } from "@/lib/coaching/inquiries";
import { isMonthlyService, type MonthlyService } from "@/lib/coaching/monthly-services";
import { getPortalLink } from "@/lib/coaching/stripe-links";
import { legalAttachments } from "@/lib/email/legal-attachments";
import { getMailer } from "@/lib/email/mailer";
import { fill, type Message } from "@/lib/email/message";
import { noticeHtml } from "@/lib/email/notice-html";

/**
 * A letter from Erika to the athlete or the parent. True when it was sent.
 * Never throws: the caller has already moved the application on, and has to
 * move it back when the letter did not go out.
 */
export async function sendLetter(
  to: Recipient,
  { subject, message, legal = false, copyToErika = true }: {
    subject: string;
    message: Message;
    /** Attach the Terms of Service and the Refund Policy. */
    legal?: boolean;
    copyToErika?: boolean;
  }
): Promise<boolean> {
  const mailer = getMailer("coaching");
  if (!mailer) return false;
  try {
    return await mailer.sendToPublic({
      to: to.to,
      cc: to.cc,
      bcc: copyToErika ? mailer.notifyEmail : undefined,
      subject,
      message,
      attachments: legal ? await legalAttachments() : undefined,
    });
  } catch (err) {
    console.error("coaching letter failed", {
      message: err instanceof Error ? err.message : String(err),
    });
    return false;
  }
}

/** After a paid Technique Review. Erika's copy is her sign that the 48 hours have begun. */
export function sendReviewPaid(inquiry: Inquiry): Promise<boolean> {
  const to = recipientOf(inquiry);
  return sendLetter(to, {
    subject: subjects.reviewPaid(to),
    message: reviewPaidMessage(to),
    legal: true,
  });
}

/** After the first monthly payment. */
export function sendWelcome(inquiry: Inquiry, program: MonthlyService): Promise<boolean> {
  const portal = getPortalLink();
  if (!portal) console.warn("welcome letter sent without the Stripe page: STRIPE_PORTAL_LINK is not set");
  const to = recipientOf(inquiry);
  return sendLetter(to, {
    subject: subjects.welcome(program),
    message: welcomeMessage(to, program, portal),
    legal: true,
  });
}

export function sendCanceled(inquiry: Inquiry, until: string): Promise<boolean> {
  const to = recipientOf(inquiry);
  const program = isMonthlyService(inquiry.service_interest)
    ? programName(inquiry.service_interest)
    : "coaching";
  return sendLetter(to, {
    subject: subjects.canceled(),
    message: canceledMessage(to, program, until),
    // Erika gets her own notice about it.
    copyToErika: false,
  });
}

type NoticeKind = "canceled" | "resumed" | "ended" | "failed";

/** Who a Stripe event is about: a saved application, or only what Stripe knows. */
export type Subject = {
  inquiry: Inquiry | null;
  customerName: string;
  customerEmail: string;
  customerUrl: string;
};

/** Tells Erika what happened to a monthly subscription. */
export async function sendSubscriptionNotice(
  kind: NoticeKind,
  { inquiry, customerName, customerEmail, customerUrl }: Subject,
  values: Record<string, string> = {}
): Promise<boolean> {
  const mailer = getMailer("subscription");
  if (!mailer) return false;
  const copy = emails.subscriptionCoach;
  const name = inquiry?.full_name || customerName || customerEmail || "Unknown customer";
  const program =
    inquiry && isMonthlyService(inquiry.service_interest)
      ? `, ${programName(inquiry.service_interest)}`
      : "";
  return mailer.sendToErika({
    subject: `${copy[kind].subjectPrefix} - ${name}${program}`,
    text: [
      // The other sentences speak of an email the athlete got from the website.
      ...(inquiry || kind === "failed" ? [fill(copy[kind].body, { name, ...values })] : []),
      ...(inquiry ? [] : [fill(copy.unknown, { customer: customerUrl })]),
      "",
      copy.replyHint,
    ].join("\n"),
    replyTo:
      (inquiry ? recipientOf(inquiry).to : customerEmail) || mailer.notifyEmail,
  });
}

/** Someone paid on a link without an application behind it. */
export async function sendUnmatchedPayment(subject: Subject): Promise<boolean> {
  const mailer = getMailer("payment");
  if (!mailer) return false;
  const copy = emails.unmatchedPayment;
  const who = subject.customerName || subject.customerEmail;
  return mailer.sendToErika({
    subject: `${copy.subjectPrefix} - ${who}`,
    text: [fill(copy.body, { name: who, customer: subject.customerUrl }), "", copy.replyHint].join(
      "\n"
    ),
    replyTo: subject.customerEmail || mailer.notifyEmail,
  });
}

/** Erika's sign-in link for the waitlist page, always to her own inbox. */
export async function sendCoachLogin(href: string): Promise<boolean> {
  const mailer = getMailer("coach login");
  if (!mailer) return false;
  const { subject, intro, button, outro } = emails.coachLogin;
  return mailer.sendToErika({
    subject,
    text: [intro, "", `${button}: ${href}`, "", outro].join("\n"),
    html: noticeHtml({ intro, buttons: [{ label: button, href, primary: true }], outro }),
    replyTo: mailer.notifyEmail,
  });
}
