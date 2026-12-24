"use server";

import { headers } from "next/headers";
import { isAllowedRequestOrigin } from "@/lib/security/origin-check";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { isTurnstileEnabled, verifyTurnstileToken } from "@/lib/security/turnstile";
import { formatReceivedAt, withdrawalSchema } from "@/lib/validation/withdrawal";
import { sendWithdrawalEmails } from "@/lib/email/notify";
import { withdrawal } from "@/content/copy";

/**
 * EU withdrawal notice from /withdraw. Nothing is saved in the database: Erika
 * gets the notice by email and the customer gets a receipt. Every problem is
 * shown to the customer, so a notice is never lost without them knowing.
 */
export async function submitWithdrawal(
  raw: Record<string, unknown>
): Promise<{ error: string } | { receivedAt: string }> {
  const failed = { error: withdrawal.error };
  const headerStore = await headers();

  if (!isAllowedRequestOrigin(headerStore)) return failed;

  const ip =
    headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerStore.get("x-real-ip") ||
    "unknown";
  if (!checkRateLimit(`withdraw:${ip}`, 5, 60_000)) return failed;

  const parsed = withdrawalSchema.safeParse(raw);
  if (!parsed.success || parsed.data.website?.trim()) return failed;

  const { full_name, email, service, payment_date, payment_reference, turnstile_token } =
    parsed.data;
  if (isTurnstileEnabled() && !(await verifyTurnstileToken(turnstile_token ?? ""))) {
    return failed;
  }

  const receivedAt = formatReceivedAt(new Date());
  const delivered = await sendWithdrawalEmails(
    { full_name, email, service, payment_date, payment_reference },
    receivedAt
  );
  return delivered ? { receivedAt } : failed;
}
