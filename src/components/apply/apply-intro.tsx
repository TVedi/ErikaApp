"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { opensWhileFull } from "@/components/apply/coaching-closed";
import { apply, applyV2 } from "@/content/copy";
import { TECHNIQUE_REVIEW } from "@/lib/marketing/technique-review-payment";

function IntroText({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <>
      <h1 id="apply-heading" className="apply-heading">
        {title}
      </h1>
      {subtitle && <p className="apply-intro">{subtitle}</p>}
    </>
  );
}

const formIntro = <IntroText title={apply.title} subtitle={apply.subtitle} />;
const closedIntro = <IntroText title={apply.closed.heading} />;

type ApplyIntroProps = {
  bookingOpen: boolean;
  applicationsOpen: boolean;
  coachingOpen: boolean;
};

function AddressAwareIntro({ bookingOpen, coachingOpen }: ApplyIntroProps) {
  const service = useSearchParams().get("service");
  if (bookingOpen && service === TECHNIQUE_REVIEW) {
    return (
      <IntroText title={applyV2.booking.title} subtitle={applyV2.booking.subtitle} />
    );
  }
  return coachingOpen || opensWhileFull(service) ? formIntro : closedIntro;
}

/**
 * Heading of /apply: the booking wording once the Technique Review is payable,
 * and the notice that every place is taken while the monthly programs are full.
 */
export function ApplyIntro(props: ApplyIntroProps) {
  const { bookingOpen, applicationsOpen, coachingOpen } = props;
  if (!applicationsOpen) return closedIntro;
  if (!bookingOpen && coachingOpen) return formIntro;
  return (
    <Suspense fallback={coachingOpen ? formIntro : closedIntro}>
      <AddressAwareIntro {...props} />
    </Suspense>
  );
}
