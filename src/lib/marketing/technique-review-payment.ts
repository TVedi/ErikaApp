/**
 * Technique Review payment (Stripe Payment Link).
 *
 * STRIPE_TECHNIQUE_REVIEW_PAYMENT_LINK is the switch. While it is empty, the
 * Technique Review uses the full application form like every other service.
 * Once it holds the link, /apply shows the short booking form for the
 * Technique Review and continues to payment after the answers are saved.
 * The link is public, no secret key is involved. Redeploy after changing it.
 */
const PAYMENT_HOST = "buy.stripe.com";

export const TECHNIQUE_REVIEW = "technique_review";

export function getTechniqueReviewPaymentLink(): string | null {
  const link = process.env.STRIPE_TECHNIQUE_REVIEW_PAYMENT_LINK?.trim();
  if (!link) return null;
  try {
    const url = new URL(link);
    return url.protocol === "https:" && url.host === PAYMENT_HOST ? link : null;
  } catch {
    return null;
  }
}

/**
 * The payment page with the payer's email filled in, and the saved booking's
 * id attached so the payment can be matched to its answers in Stripe.
 */
export function techniqueReviewCheckoutUrl(
  link: string,
  { email, bookingId }: { email: string; bookingId: string }
): string {
  const url = new URL(link);
  url.searchParams.set("prefilled_email", email);
  url.searchParams.set("client_reference_id", bookingId);
  return url.toString();
}
