import Image from "next/image";
import { PublicLayout } from "@/components/layout/public-layout";
import { ApplyForm } from "@/components/apply/apply-form";
import { ApplyIntro } from "@/components/apply/apply-intro";
import { CoachingClosed, CoachingClosedGate } from "@/components/apply/coaching-closed";
import { nav } from "@/content/copy";
import { areApplicationsOpen, isCoachingOpen } from "@/lib/enrollment";
import { sitePhotos } from "@/lib/marketing/site-photos";
import { getTechniqueReviewPaymentLink } from "@/lib/marketing/technique-review-payment";
import type { Metadata } from "next";

const photo = sitePhotos.applyPortrait;

export const metadata: Metadata = {
  title: "Apply",
  description: "Request an evaluation for Medveczky Performance with Erika Medveczky.",
};

export default function ApplyPage() {
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();
  const applicationsOpen = areApplicationsOpen();
  const coachingOpen = isCoachingOpen();
  const bookingOpen = applicationsOpen && getTechniqueReviewPaymentLink() !== null;
  const form = (
    <ApplyForm
      turnstileSiteKey={turnstileSiteKey || undefined}
      bookingOpen={bookingOpen}
      coachingOpen={coachingOpen}
    />
  );

  return (
    <PublicLayout>
      <section className="apply-page" aria-labelledby="apply-heading">
        <div className="apply-split">
          <div className="apply-content">
            <p className="apply-eyebrow">{nav.apply}</p>
            <ApplyIntro
              bookingOpen={bookingOpen}
              applicationsOpen={applicationsOpen}
              coachingOpen={coachingOpen}
            />
            <div className="premium-card apply-form-card">
              {!applicationsOpen ? (
                <CoachingClosed />
              ) : coachingOpen ? (
                form
              ) : (
                <CoachingClosedGate>{form}</CoachingClosedGate>
              )}
            </div>
          </div>

          <div className="apply-photo-col">
            <div className="split-photo-mask apply-photo-mask">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="50vw"
                className="object-cover apply-photo"
                style={{ objectPosition: photo.objectPosition }}
              />
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
