import { describe, expect, it } from "vitest";
import { legal } from "@/content/copy";
import { termsDocument } from "@/content/legal/terms";
import { LEGAL_DOCUMENTS, legalAttachments } from "@/lib/email/legal-attachments";

const isoDay = (lastUpdated: string) => {
  const day = new Date(`${lastUpdated.replace("Last updated: ", "")} 12:00 UTC`);
  return day.toISOString().slice(0, 10);
};

describe("attached policies", () => {
  it("carry the date of the pages on the site", () => {
    expect(LEGAL_DOCUMENTS.terms.updated).toBe(isoDay(termsDocument.lastUpdated));
    expect(LEGAL_DOCUMENTS.refundPolicy.updated).toBe(isoDay(legal.refund.lastUpdated));
  });

  it("are two PDF files", async () => {
    const files = await legalAttachments();
    expect(files.map((file) => file.filename)).toEqual([
      "Medveczky-Performance-Terms-of-Service.pdf",
      "Medveczky-Performance-Refund-Policy.pdf",
    ]);
    for (const { content } of files) {
      expect(Buffer.from(content, "base64").subarray(0, 5).toString()).toBe("%PDF-");
    }
  });
});
