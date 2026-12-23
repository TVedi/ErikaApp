import { afterEach, describe, expect, it } from "vitest";
import {
  getTechniqueReviewPaymentLink,
  techniqueReviewCheckoutUrl,
} from "@/lib/marketing/technique-review-payment";
import { applyFormSchema, bookingFormSchema } from "@/lib/validation/apply-form";

const NAME = "STRIPE_TECHNIQUE_REVIEW_PAYMENT_LINK";
const original = process.env[NAME];

afterEach(() => {
  if (original === undefined) delete process.env[NAME];
  else process.env[NAME] = original;
});

const adult = {
  full_name: "Anna Test",
  email: "Anna@Example.com",
  location: "USA",
  athlete_age: "30",
  athlete_level: "club",
  service_interest: "technique_review",
  event_focus: "500m",
  terms_accepted: true,
  privacy_consent: true,
};

describe("technique review payment link", () => {
  it("is off without a link, and for anything that is not a Stripe payment page", () => {
    delete process.env[NAME];
    expect(getTechniqueReviewPaymentLink()).toBeNull();
    for (const bad of ["", "  ", "not a link", "http://buy.stripe.com/x", "https://example.com/x"]) {
      process.env[NAME] = bad;
      expect(getTechniqueReviewPaymentLink()).toBeNull();
    }
  });

  it("is on with a Stripe payment link", () => {
    process.env[NAME] = " https://buy.stripe.com/abc123 ";
    expect(getTechniqueReviewPaymentLink()).toBe("https://buy.stripe.com/abc123");
  });

  it("carries the payer's email and the booking id", () => {
    const url = new URL(
      techniqueReviewCheckoutUrl("https://buy.stripe.com/abc123", {
        email: "anna+kayak@example.com",
        bookingId: "11111111-2222-3333-4444-555555555555",
      })
    );
    expect(url.origin + url.pathname).toBe("https://buy.stripe.com/abc123");
    expect(url.searchParams.get("prefilled_email")).toBe("anna+kayak@example.com");
    expect(url.searchParams.get("client_reference_id")).toBe(
      "11111111-2222-3333-4444-555555555555"
    );
  });
});

describe("booking form", () => {
  it("accepts the short set of answers the full application would refuse", () => {
    expect(bookingFormSchema.safeParse(adult).success).toBe(true);
    expect(applyFormSchema.safeParse(adult).success).toBe(false);
  });

  it("needs both consents", () => {
    expect(bookingFormSchema.safeParse({ ...adult, terms_accepted: false }).success).toBe(false);
    expect(bookingFormSchema.safeParse({ ...adult, privacy_consent: false }).success).toBe(false);
  });

  it("is only for the Technique Review and never for under 13", () => {
    expect(
      bookingFormSchema.safeParse({ ...adult, service_interest: "performance_coaching" }).success
    ).toBe(false);
    expect(bookingFormSchema.safeParse({ ...adult, athlete_age: "12" }).success).toBe(false);
  });

  it("needs a parent with a separate email for ages 13 to 17", () => {
    const minor = { ...adult, athlete_age: "15" };
    expect(bookingFormSchema.safeParse(minor).success).toBe(false);
    expect(
      bookingFormSchema.safeParse({
        ...minor,
        guardian_name: "Eva Test",
        guardian_email: "anna@example.com",
      }).success
    ).toBe(false);
    expect(
      bookingFormSchema.safeParse({
        ...minor,
        guardian_name: "Eva Test",
        guardian_email: "eva@example.com",
      }).success
    ).toBe(true);
  });
});
