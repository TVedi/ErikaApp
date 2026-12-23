import Image from "next/image";
import { PublicLayout } from "@/components/layout/public-layout";
import { ApplyForm } from "@/components/apply/apply-form";
import { ApplyIntro } from "@/components/apply/apply-intro";
import { LinkButton } from "@/components/ui/link-button";
import { apply, nav } from "@/content/copy";
import { areApplicationsOpen, isWaitlistOpen } from "@/lib/enrollment";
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
  const bookingOpen = areApplicationsOpen() && getTechniqueReviewPaymentLink() !== null;

  return (
    <PublicLayout>
      <section className="apply-page" aria-labelledby="apply-heading">
        <div className="apply-split">
          <div className="apply-content">
            <p className="apply-eyebrow">{nav.apply}</p>
            <ApplyIntro bookingOpen={bookingOpen} />
            <div className="premium-card apply-form-card">
              {areApplicationsOpen() ? (
                <ApplyForm
                  turnstileSiteKey={turnstileSiteKey || undefined}
                  bookingOpen={bookingOpen}
                />
              ) : (
                <div className="apply-closed" role="status">
                  <h2 className="apply-closed-heading">{apply.closed.heading}</h2>
                  <p className="apply-closed-body">{apply.closed.body}</p>
                  {isWaitlistOpen() ? (
                    <>
                      <p className="apply-closed-body">{apply.closed.waitlistBody}</p>
                      <LinkButton href="/?interest=coaching#waitlist" className="btn-cta-primary apply-closed-cta">
                        {apply.closed.waitlistCta}
                      </LinkButton>
                    </>
                  ) : (
                    <p className="apply-closed-body">{apply.closed.checkBack}</p>
                  )}
                </div>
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
