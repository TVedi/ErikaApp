import { z } from "zod";

export const withdrawalServices = [
  "technique_review",
  "performance_coaching",
  "high_performance_coaching",
] as const;

const DAY_MS = 24 * 60 * 60 * 1000;

/** A real calendar day that is not in the future (one day of slack for time zones). */
export function isPastDate(value: string, now: number = Date.now()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const day = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(day.getTime())) return false;
  if (day.toISOString().slice(0, 10) !== value) return false;
  return day.getTime() <= now + DAY_MS;
}

/** The notice may ask only for a name, the contract and where to confirm it. */
export const withdrawalSchema = z.object({
  full_name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254).transform((v) => v.toLowerCase()),
  service: z.enum(withdrawalServices),
  payment_date: z
    .string()
    .trim()
    .refine((v) => isPastDate(v))
    .optional()
    .or(z.literal("")),
  payment_reference: z.string().trim().max(100).optional(),
  website: z.string().optional(),
  turnstile_token: z.string().optional(),
});

/** "December 23, 2026 at 8:24 PM EST", the time shown on every receipt. */
export function formatReceivedAt(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  })
    .format(date)
    .replace(/\u202f/g, " ");
}
