import { createHmac } from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Inquiry } from "@/lib/coaching/inquiries";
import { handleStripeEvent } from "@/lib/stripe/events";
import { isStripeSignatureValid } from "@/lib/stripe/signature";

vi.mock("server-only", () => ({}));

const db = vi.hoisted(() => ({ row: null as Record<string, unknown> | null }));
const mail = vi.hoisted(() => ({
  sendReviewPaid: vi.fn<(...args: unknown[]) => Promise<boolean>>(async () => true),
  sendWelcome: vi.fn<(...args: unknown[]) => Promise<boolean>>(async () => true),
  sendCanceled: vi.fn<(...args: unknown[]) => Promise<boolean>>(async () => true),
  sendSubscriptionNotice: vi.fn<(...args: unknown[]) => Promise<boolean>>(async () => true),
  sendUnmatchedPayment: vi.fn<(...args: unknown[]) => Promise<boolean>>(async () => true),
}));
vi.mock("@/lib/email/coaching", () => mail);
vi.mock("@/lib/coaching/inquiries", () => ({
  getInquiry: async (id: string) => (db.row?.id === id ? { ...db.row } : null),
  getInquiryByCustomer: async (customer: string) =>
    db.row?.stripe_customer_id === customer ? { ...db.row } : null,
  moveInquiry: async (id: string, from: string[], to: string, extra = {}) => {
    if (db.row?.id !== id || !from.includes(String(db.row.status))) return false;
    Object.assign(db.row, extra, { status: to });
    return true;
  },
}));

const ID = "3f0c8a52-6f1e-4a55-9a5e-0d6f1f9f2b11";
const END = Date.UTC(2027, 1, 2, 17) / 1000;

function application(status: string, extra: Partial<Inquiry> & { stripe_customer_id?: string } = {}) {
  db.row = { id: ID, full_name: "Anna", service_interest: "performance_coaching", status, ...extra };
}
const paid = (service: string, extra = {}) => ({
  type: "checkout.session.completed",
  livemode: true,
  data: {
    object: {
      client_reference_id: ID,
      customer: "cus_1",
      customer_details: { email: "a@example.com", name: "Anna" },
      metadata: { service },
      payment_status: "paid",
      ...extra,
    },
  },
});
const updated = (object: object, previous_attributes: object) => ({
  type: "customer.subscription.updated",
  livemode: true,
  data: {
    object: {
      customer: "cus_1",
      cancel_at: null,
      cancel_at_period_end: false,
      items: { data: [{ current_period_end: END }] },
      ...object,
    },
    previous_attributes,
  },
});

beforeEach(() => {
  for (const send of Object.values(mail)) send.mockReset().mockResolvedValue(true);
});

describe("Stripe messages", () => {
  it("welcome a monthly athlete once, however often Stripe repeats itself", async () => {
    application("accepted");
    await handleStripeEvent(paid("performance_coaching"));
    await handleStripeEvent(paid("performance_coaching"));
    expect(mail.sendWelcome).toHaveBeenCalledTimes(1);
    expect(db.row).toMatchObject({ status: "paid", stripe_customer_id: "cus_1" });
  });

  it("thank for a Technique Review", async () => {
    application("new", { service_interest: "technique_review" });
    await handleStripeEvent(paid("technique_review", { customer: null }));
    expect(mail.sendReviewPaid).toHaveBeenCalledTimes(1);
    expect(mail.sendWelcome).not.toHaveBeenCalled();
  });

  it("try again later when the letter could not be sent", async () => {
    application("accepted");
    mail.sendWelcome.mockResolvedValueOnce(false);
    await expect(handleStripeEvent(paid("performance_coaching"))).rejects.toThrow();
    expect(db.row?.status).toBe("accepted");
    await handleStripeEvent(paid("performance_coaching"));
    expect(db.row?.status).toBe("paid");
    expect(mail.sendWelcome).toHaveBeenCalledTimes(2);
  });

  it("wait for slow payment methods and leave other products alone", async () => {
    application("accepted");
    await handleStripeEvent(paid("performance_coaching", { payment_status: "unpaid" }));
    await handleStripeEvent(paid("video_course"));
    expect(db.row?.status).toBe("accepted");
    expect(mail.sendWelcome).not.toHaveBeenCalled();
    expect(mail.sendUnmatchedPayment).not.toHaveBeenCalled();
  });

  it("tell Erika about a payment without an application", async () => {
    application("new");
    await handleStripeEvent(paid("performance_coaching", { client_reference_id: null }));
    expect(mail.sendUnmatchedPayment).toHaveBeenCalledTimes(1);
    expect(mail.sendWelcome).not.toHaveBeenCalled();
  });

  it("confirm a cancellation once, with the end of the paid month", async () => {
    application("paid", { stripe_customer_id: "cus_1" });
    const event = updated({ cancel_at_period_end: true }, { cancel_at_period_end: false });
    await handleStripeEvent(event);
    await handleStripeEvent(event);
    expect(mail.sendCanceled).toHaveBeenCalledTimes(1);
    expect(mail.sendCanceled.mock.calls[0][1]).toBe("February 2, 2027");
    expect(mail.sendSubscriptionNotice.mock.calls.map(([kind]) => kind)).toEqual(["canceled"]);
  });

  it("read a cancellation from cancel_at as well", async () => {
    application("paid", { stripe_customer_id: "cus_1" });
    await handleStripeEvent(updated({ cancel_at: END }, { cancel_at: null }));
    expect(mail.sendCanceled).toHaveBeenCalledTimes(1);
  });

  it("tell only Erika when a cancellation is taken back", async () => {
    application("canceled", { stripe_customer_id: "cus_1" });
    await handleStripeEvent(updated({}, { cancel_at_period_end: true }));
    expect(mail.sendCanceled).not.toHaveBeenCalled();
    expect(mail.sendSubscriptionNotice.mock.calls[0][0]).toBe("resumed");
    expect(db.row?.status).toBe("paid");
  });

  it("stay quiet when something else changes on a subscription, such as the card", async () => {
    application("paid", { stripe_customer_id: "cus_1" });
    await handleStripeEvent(updated({}, { default_payment_method: "pm_1" }));
    expect(mail.sendCanceled).not.toHaveBeenCalled();
    expect(mail.sendSubscriptionNotice).not.toHaveBeenCalled();
  });

  it("report a subscription that ended at once, not one that ran to its end", async () => {
    application("canceled", { stripe_customer_id: "cus_1" });
    const deleted = (object: object) => ({
      ...updated(object, {}),
      type: "customer.subscription.deleted",
    });
    await handleStripeEvent(deleted({ cancel_at_period_end: true }));
    expect(mail.sendSubscriptionNotice).not.toHaveBeenCalled();
    application("paid", { stripe_customer_id: "cus_1" });
    await handleStripeEvent(deleted({}));
    expect(mail.sendSubscriptionNotice.mock.calls[0][0]).toBe("ended");
  });

  it("report the first failed try of a monthly payment only", async () => {
    application("paid", { stripe_customer_id: "cus_1" });
    const failed = (attempt_count: number, billing_reason = "subscription_cycle") => ({
      type: "invoice.payment_failed",
      livemode: true,
      data: {
        object: {
          customer: "cus_1",
          customer_email: "a@example.com",
          customer_name: "Anna",
          amount_due: 42500,
          currency: "usd",
          attempt_count,
          billing_reason,
        },
      },
    });
    await handleStripeEvent(failed(1));
    await handleStripeEvent(failed(2));
    await handleStripeEvent(failed(1, "subscription_create"));
    expect(mail.sendSubscriptionNotice).toHaveBeenCalledTimes(1);
    expect(mail.sendSubscriptionNotice.mock.calls[0]).toMatchObject([
      "failed",
      {},
      { amount: "$425.00" },
    ]);
  });
});

describe("Stripe signature", () => {
  const now = new Date("2027-01-02T15:00:00Z");
  const time = now.getTime() / 1000;
  const sign = (body: string, secret = "whsec_a", t = time) =>
    `t=${t},v1=${createHmac("sha256", secret).update(`${t}.${body}`).digest("hex")}`;

  it("accepts Stripe's own messages only", () => {
    expect(isStripeSignatureValid("{}", sign("{}"), "whsec_a", now)).toBe(true);
    expect(isStripeSignatureValid("{ }", sign("{}"), "whsec_a", now)).toBe(false);
    expect(isStripeSignatureValid("{}", sign("{}", "whsec_b"), "whsec_a", now)).toBe(false);
    expect(isStripeSignatureValid("{}", sign("{}", "whsec_a", time - 301), "whsec_a", now)).toBe(false);
    expect(isStripeSignatureValid("{}", null, "whsec_a", now)).toBe(false);
    expect(isStripeSignatureValid("{}", "t=1,v1=", "whsec_a", now)).toBe(false);
  });
});
