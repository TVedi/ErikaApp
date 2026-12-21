import { PublicLayout } from "@/components/layout/public-layout";
import { LegalHtml } from "@/components/legal/legal-html";
import { termsDocument } from "@/content/legal/terms";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: termsDocument.title,
};

export default function TermsPage() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <LegalHtml {...termsDocument} />
      </div>
    </PublicLayout>
  );
}
