import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Attachment } from "@/lib/email/mailer";

/**
 * The Terms of Service and the Refund Policy as PDFs, attached to Erika's
 * acceptance and to the letters that follow a payment. They hold the same
 * words as the pages on the site.
 * When a policy changes, make its PDF again, save it in src/content/legal/pdf
 * under the new date and change the date here. A test fails while the date
 * differs from the page. next.config.ts packs the folder with the functions
 * that send them.
 */
export const LEGAL_DOCUMENTS = {
  terms: { name: "Terms-of-Service", updated: "2026-12-23" },
  refundPolicy: { name: "Refund-Policy", updated: "2026-12-23" },
} as const;

export function legalAttachments(): Promise<Attachment[]> {
  return Promise.all(
    Object.values(LEGAL_DOCUMENTS).map(async ({ name, updated }) => {
      const file = `${name.toLowerCase()}-${updated}.pdf`;
      const pdf = await readFile(path.join(process.cwd(), "src/content/legal/pdf", file));
      return { filename: `Medveczky-Performance-${name}.pdf`, content: pdf.toString("base64") };
    })
  );
}
