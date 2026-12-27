import { createHmac, timingSafeEqual } from "node:crypto";

/** Stripe's own limit for how old a message may be. */
const TOLERANCE_SECONDS = 300;

/**
 * Proves that a message came from Stripe: the "Stripe-Signature" header holds
 * the time and an HMAC of the body, made with the webhook's signing secret.
 */
export function isStripeSignatureValid(
  payload: string,
  header: string | null,
  secret: string,
  now: Date = new Date()
): boolean {
  if (!header) return false;
  const parts = header.split(",").map((part) => part.trim().split("=", 2));
  const time = parts.find(([key]) => key === "t")?.[1];
  if (!time || !/^\d+$/.test(time)) return false;
  if (Math.abs(now.getTime() / 1000 - Number(time)) > TOLERANCE_SECONDS) return false;
  const wanted = createHmac("sha256", secret).update(`${time}.${payload}`).digest();
  return parts.some(([key, value]) => {
    if (key !== "v1" || !value) return false;
    const given = Buffer.from(value, "hex");
    return given.length === wanted.length && timingSafeEqual(given, wanted);
  });
}
