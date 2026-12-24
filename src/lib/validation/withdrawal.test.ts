import { describe, expect, it } from "vitest";
import { withdrawal } from "@/content/copy";
import {
  formatReceivedAt,
  isPastDate,
  withdrawalSchema,
  withdrawalServices,
} from "@/lib/validation/withdrawal";

const notice = {
  full_name: "Anna Kovács",
  email: "Anna@Example.com",
  service: "performance_coaching",
  payment_date: "2026-12-20",
};

describe("withdrawalSchema", () => {
  it("accepts a notice and normalizes the email", () => {
    const parsed = withdrawalSchema.safeParse(notice);
    expect(parsed.success && parsed.data.email).toBe("anna@example.com");
  });

  it("does not need the payment date", () => {
    expect(withdrawalSchema.safeParse({ ...notice, payment_date: "" }).success).toBe(true);
    expect(withdrawalSchema.safeParse({ ...notice, payment_date: undefined }).success).toBe(true);
  });

  it("takes an optional payment reference of a sensible length", () => {
    expect(
      withdrawalSchema.safeParse({ ...notice, payment_reference: " 1234-5678 " }).data
        ?.payment_reference
    ).toBe("1234-5678");
    expect(
      withdrawalSchema.safeParse({ ...notice, payment_reference: "x".repeat(101) }).success
    ).toBe(false);
  });

  it("needs a name, a valid email and a known service", () => {
    expect(withdrawalSchema.safeParse({ ...notice, full_name: " " }).success).toBe(false);
    expect(withdrawalSchema.safeParse({ ...notice, email: "anna" }).success).toBe(false);
    expect(withdrawalSchema.safeParse({ ...notice, service: "camp" }).success).toBe(false);
  });

  it("offers exactly the services the form lists", () => {
    expect(withdrawal.serviceOptions.map((option) => option.value)).toEqual([
      ...withdrawalServices,
    ]);
  });
});

describe("isPastDate", () => {
  const now = Date.UTC(2026, 11, 23, 12);
  it("accepts today and earlier, not next week or a day that does not exist", () => {
    expect(isPastDate("2026-12-23", now)).toBe(true);
    expect(isPastDate("2026-12-01", now)).toBe(true);
    expect(isPastDate("2026-12-30", now)).toBe(false);
    expect(isPastDate("2026-02-30", now)).toBe(false);
  });
});

describe("formatReceivedAt", () => {
  it("shows the date, the time and the time zone", () => {
    expect(formatReceivedAt(new Date(Date.UTC(2026, 11, 24, 1, 24)))).toBe(
      "December 23, 2026 at 8:24 PM EST"
    );
  });
});
