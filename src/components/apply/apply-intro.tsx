"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { apply, applyV2 } from "@/content/copy";
import { TECHNIQUE_REVIEW } from "@/lib/marketing/technique-review-payment";

function IntroText({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <>
      <h1 id="apply-heading" className="apply-heading">
        {title}
      </h1>
      <p className="apply-intro">{subtitle}</p>
    </>
  );
}

function BookingAwareIntro() {
  const isBooking = useSearchParams().get("service") === TECHNIQUE_REVIEW;
  return isBooking ? (
    <IntroText title={applyV2.booking.title} subtitle={applyV2.booking.subtitle} />
  ) : (
    <IntroText title={apply.title} subtitle={apply.subtitle} />
  );
}

/** Heading of /apply: the booking wording once the Technique Review is payable. */
export function ApplyIntro({ bookingOpen }: { bookingOpen: boolean }) {
  const fallback = <IntroText title={apply.title} subtitle={apply.subtitle} />;
  if (!bookingOpen) return fallback;
  return (
    <Suspense fallback={fallback}>
      <BookingAwareIntro />
    </Suspense>
  );
}
