import Link from "next/link";
import { PublicLayout } from "@/components/layout/public-layout";
import { WithdrawalForm } from "@/components/legal/withdrawal-form";
import { withdrawal } from "@/content/copy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: withdrawal.title,
  robots: { index: false },
};

const REFUND_LINK_TEXT = "Refund Policy";
const introParts = withdrawal.intro.split(REFUND_LINK_TEXT);

export default function WithdrawPage() {
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();

  return (
    <PublicLayout>
      {/* apply-page brings the form styles shared with /apply. */}
      <div className="apply-page">
        <div className="mx-auto max-w-xl px-4 py-12 sm:px-6 sm:py-16">
          <h1 className="text-3xl font-bold text-foreground">{withdrawal.title}</h1>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            {introParts[0]}
            <Link href="/refund-policy" className="apply-inline-link">
              {REFUND_LINK_TEXT}
            </Link>
            {introParts.slice(1).join(REFUND_LINK_TEXT)}
          </p>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            {withdrawal.acknowledgement}
          </p>

          <div className="premium-card apply-form-card mt-8">
            <WithdrawalForm turnstileSiteKey={turnstileSiteKey || undefined} />
          </div>

          <details className="mt-8 text-sm text-muted-foreground">
            <summary className="cursor-pointer">{withdrawal.modelForm.title}</summary>
            <p className="mt-3">{withdrawal.modelForm.note}</p>
            {withdrawal.modelForm.lines.map((line) => (
              <p key={line} className="mt-2 leading-relaxed">
                {line}
              </p>
            ))}
          </details>
        </div>
      </div>
    </PublicLayout>
  );
}
