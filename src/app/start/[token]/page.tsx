import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LinkNotice } from "@/components/apply/link-notice";
import { getInquiry } from "@/lib/coaching/inquiries";
import { recipientOf } from "@/lib/coaching/letters";
import { isMonthlyService } from "@/lib/coaching/monthly-services";
import { readSignedToken } from "@/lib/coaching/signed-link";
import { getMonthlyPaymentLink } from "@/lib/coaching/stripe-links";
import { stripeCheckoutUrl } from "@/lib/marketing/technique-review-payment";

export const metadata: Metadata = { title: "Your place", robots: { index: false } };

/**
 * The payment button in Erika's acceptance. It leads to the Stripe page of the
 * offered program until the place expires, and only while the offer stands.
 */
export default async function StartPage({ params }: { params: Promise<{ token: string }> }) {
  const link = readSignedToken("start", (await params).token);
  if (!link.valid) return <LinkNotice kind="inactive" />;

  const inquiry = await getInquiry(link.id);
  if (inquiry?.status === "paid" || inquiry?.status === "canceled") {
    return <LinkNotice kind="paid" />;
  }
  if (link.expired) return <LinkNotice kind="startExpired" />;

  const paymentLink =
    inquiry?.status === "accepted" && isMonthlyService(inquiry.service_interest)
      ? getMonthlyPaymentLink(inquiry.service_interest)
      : null;
  if (!inquiry || !paymentLink) return <LinkNotice kind="inactive" />;

  redirect(
    // Under 18 the parent pays, so the receipt goes to the parent.
    stripeCheckoutUrl(paymentLink, { email: recipientOf(inquiry).to, bookingId: inquiry.id })
  );
}
