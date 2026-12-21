import { PublicLayout } from "@/components/layout/public-layout";
import { LegalHtml } from "@/components/legal/legal-html";
import { medicalDisclaimerDocument } from "@/content/legal/medical-disclaimer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: medicalDisclaimerDocument.title,
};

export default function MedicalDisclaimerPage() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <LegalHtml {...medicalDisclaimerDocument} />
      </div>
    </PublicLayout>
  );
}
