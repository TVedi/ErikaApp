import { PublicLayout } from "@/components/layout/public-layout";
import { LegalHtml } from "@/components/legal/legal-html";
import { privacyDocument } from "@/content/legal/privacy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: privacyDocument.title,
};

export default function PrivacyPage() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <LegalHtml {...privacyDocument} />
      </div>
    </PublicLayout>
  );
}
