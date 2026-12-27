import type { MonthlyService } from "@/lib/coaching/monthly-services";

/**
 * Addresses made in Stripe, set in Vercel. They are public pages, no key is
 * involved. Redeploy after changing one.
 *   STRIPE_PERFORMANCE_PAYMENT_LINK       https://buy.stripe.com/...
 *   STRIPE_HIGH_PERFORMANCE_PAYMENT_LINK  https://buy.stripe.com/...
 *   STRIPE_PORTAL_LINK                    https://billing.stripe.com/p/login/...
 */
function stripeUrl(value: string | undefined, host: string): string | null {
  const link = value?.trim();
  if (!link) return null;
  try {
    const url = new URL(link);
    return url.protocol === "https:" && url.host === host ? link : null;
  } catch {
    return null;
  }
}

export function getMonthlyPaymentLink(service: MonthlyService): string | null {
  return stripeUrl(
    service === "performance_coaching"
      ? process.env.STRIPE_PERFORMANCE_PAYMENT_LINK
      : process.env.STRIPE_HIGH_PERFORMANCE_PAYMENT_LINK,
    "buy.stripe.com"
  );
}

export function getPortalLink(): string | null {
  return stripeUrl(process.env.STRIPE_PORTAL_LINK, "billing.stripe.com");
}
