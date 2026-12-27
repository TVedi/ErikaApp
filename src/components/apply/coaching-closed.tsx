"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { LinkButton } from "@/components/ui/link-button";
import { apply, applyV2 } from "@/content/copy";
import { isMonthlyService } from "@/lib/coaching/monthly-services";
import { TECHNIQUE_REVIEW } from "@/lib/marketing/technique-review-payment";

/** While the monthly programs are full, the form opens only for these. */
export function opensWhileFull(service: string | null): boolean {
  return applyV2.coachingInterest.options.some(
    (option) => option.value === service && !isMonthlyService(option.value)
  );
}

/** Shown in place of the form while every coaching place is taken. */
export function CoachingClosed({ reviewOpen = false }: { reviewOpen?: boolean }) {
  const { closed } = apply;
  return (
    <div className="apply-closed" role="status">
      <p className="apply-closed-body">{closed.thanks}</p>
      <p className="apply-closed-body">{closed.body}</p>
      <p className="apply-closed-body">{closed.waitlistBody}</p>
      <LinkButton
        href="/?interest=coaching#waitlist"
        className="btn-cta-primary apply-closed-cta"
      >
        {closed.waitlistCta}
      </LinkButton>
      {reviewOpen && (
        <p className="apply-closed-body">
          {closed.reviewBefore}
          <Link href={`/apply?service=${TECHNIQUE_REVIEW}`} className="apply-inline-link">
            {closed.reviewLink}
          </Link>
          {closed.reviewAfter}
        </p>
      )}
      <p className="apply-closed-body">
        {closed.emailBefore}
        <a href={`mailto:${closed.email}`} className="apply-inline-link">
          {closed.email}
        </a>
      </p>
      <p className="apply-closed-body">{closed.signOff}</p>
    </div>
  );
}

function Gate({ children }: { children: React.ReactNode }) {
  const service = useSearchParams().get("service");
  return opensWhileFull(service) ? children : <CoachingClosed reviewOpen />;
}

/** The form for the Technique Review and the camp, the notice for the rest. */
export function CoachingClosedGate({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <Gate>{children}</Gate>
    </Suspense>
  );
}
