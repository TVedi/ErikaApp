import type { Metadata } from "next";
import { ApplyForm } from "@/components/apply/apply-form";
import { LinkNotice } from "@/components/apply/link-notice";
import { PublicLayout } from "@/components/layout/public-layout";
import { apply, nav } from "@/content/copy";
import { readSignedToken } from "@/lib/coaching/signed-link";
import { getWaitlistEntry } from "@/lib/coaching/waitlist";
import { getTechniqueReviewPaymentLink } from "@/lib/marketing/technique-review-payment";

export const metadata: Metadata = { title: "Apply", robots: { index: false } };

/** The application form for one invited person. It opens while places are full too. */
export default async function InvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const link = readSignedToken("invite", token);
  if (!link.valid) return <LinkNotice kind="inactive" />;
  if (link.expired) return <LinkNotice kind="inviteExpired" />;
  const entry = await getWaitlistEntry(link.id);
  if (!entry) return <LinkNotice kind="inactive" />;
  if (entry.applied_at) return <LinkNotice kind="inviteUsed" />;

  return (
    <PublicLayout>
      <section className="apply-page" aria-labelledby="apply-heading">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="apply-eyebrow">{nav.apply}</p>
          <h1 id="apply-heading" className="apply-heading">
            {apply.title}
          </h1>
          <p className="apply-intro">{apply.subtitle}</p>
          <div className="premium-card apply-form-card">
            <ApplyForm
              turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || undefined}
              bookingOpen={getTechniqueReviewPaymentLink() !== null}
              invite={token}
            />
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
