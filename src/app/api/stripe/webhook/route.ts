import { handleStripeEvent, type StripeEvent } from "@/lib/stripe/events";
import { isStripeSignatureValid } from "@/lib/stripe/signature";

/**
 * Stripe tells the site here about payments, cancellations and failed monthly
 * charges, and the letters go out. STRIPE_WEBHOOK_SECRET is the signing secret
 * of this address in Stripe. Anything not signed with it is refused.
 */
export async function POST(request: Request): Promise<Response> {
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (!secret) {
    console.error("stripe webhook: STRIPE_WEBHOOK_SECRET is not set");
    return new Response("Not configured", { status: 503 });
  }

  const payload = await request.text();
  if (!isStripeSignatureValid(payload, request.headers.get("stripe-signature"), secret)) {
    return new Response("Invalid signature", { status: 400 });
  }

  let event: StripeEvent;
  try {
    event = JSON.parse(payload) as StripeEvent;
  } catch {
    return new Response("Invalid body", { status: 400 });
  }

  try {
    await handleStripeEvent(event);
    return new Response("ok");
  } catch (err) {
    console.error("stripe webhook failed", {
      type: event.type,
      message: err instanceof Error ? err.message : String(err),
    });
    return new Response("Try again", { status: 500 });
  }
}
