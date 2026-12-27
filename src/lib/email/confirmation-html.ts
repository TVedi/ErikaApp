import type { Block } from "@/lib/email/message";
import { getSiteUrl } from "@/lib/seo/site-url";

/**
 * Erika's picture for the signature band at the bottom of the email: her
 * portrait (from public/egyeni.jpg, centred with both shoulders, fading into
 * the green on the left) and the gold EM monogram. The version in the names
 * (-v1, -v2) lets a new picture be published under a new name, because email
 * apps keep old images cached; v1 stays in place for emails already sent.
 */
export const EMAIL_PORTRAIT_PATH = "/email/erika-portrait-v2.jpg";
export const EMAIL_MONOGRAM_PATH = "/email/em-monogram-v1.png";

const CANVAS = "#031714";
const GOLD = "#d8b96a";
const CREAM = "#f7f1e6";
const CREAM_MUTED = "#cfc8bb";
const PAGE = "#f3efe7";
const TEXT = "#1f2a27";
const MUTED = "#6b706d";
const SANS = "Arial, Helvetica, sans-serif";
const SERIF = "Georgia, 'Times New Roman', serif";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const TEXT_STYLE = `font-family:${SANS};font-size:16px;line-height:1.6;color:${TEXT};`;

/** Escaped text with its web addresses made clickable. */
function linkedText(value: string): string {
  return escapeHtml(value).replace(
    /https:\/\/[^\s<]*[^\s<.,;:!?)]/g,
    (url) => `<a href="${url}" style="color:${CANVAS};text-decoration:underline;">${url}</a>`
  );
}

function blockHtml(block: Block): string {
  if (typeof block === "string") {
    return `<p style="margin:0 0 16px;${TEXT_STYLE}">${linkedText(block)}</p>`;
  }
  if ("list" in block) {
    const items = block.list
      .map((item) => `<li style="margin:0 0 8px;">${linkedText(item)}</li>`)
      .join("\n");
    return `<ul style="margin:0 0 16px;padding:0 0 0 22px;${TEXT_STYLE}">\n${items}\n</ul>`;
  }
  return buttonHtml(block.button);
}

/** A table cell with a colour, so the button also holds together in Outlook. */
export function buttonHtml(
  { label, href }: { label: string; href: string },
  { background = CANVAS, color = "#ffffff", padding = "14px 32px" } = {}
): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px;"><tr><td style="background:${background};border-radius:8px;"><a href="${escapeHtml(href)}" style="display:inline-block;padding:${padding};font-family:${SANS};font-size:16px;font-weight:bold;line-height:1.2;color:${color};text-decoration:none;">${escapeHtml(label)}</a></td></tr></table>`;
}

type ConfirmationHtmlInput = {
  greeting: string;
  paragraphs: readonly Block[];
  /** Name in the signature band. */
  signOff: string;
  /** Lines under the name, e.g. "Olympian & 8× World Champion", "Sprint Kayak Coach". */
  titleLines: readonly string[];
  /** Defaults to the live site address. */
  siteUrl?: string;
};

/**
 * The HTML version of a confirmation email: the message first, then a short
 * dark-green signature band with Erika's name and her portrait, as in the
 * share image. The name and titles are real text, so they still show when an
 * email app blocks images; the plain-text version is sent alongside.
 */
export function confirmationHtml({
  greeting,
  paragraphs,
  signOff,
  titleLines,
  siteUrl = getSiteUrl(),
}: ConfirmationHtmlInput): string {
  const portraitUrl = `${siteUrl}${EMAIL_PORTRAIT_PATH}`;
  const monogramUrl = `${siteUrl}${EMAIL_MONOGRAM_PATH}`;
  const siteLabel = new URL(siteUrl).host.replace(/^www\./, "");
  const text = [greeting, ...paragraphs].map(blockHtml).join("\n");
  const titles = titleLines.map(escapeHtml).join("<br>");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escapeHtml(signOff)}</title>
<style>
@media (max-width: 480px) {
  .em-sig-text { padding: 12px 6px 12px 20px !important; }
  .em-sig-name { font-size: 17px !important; }
  .em-portrait { width: 150px !important; height: 158px !important; }
  .em-portrait-cell { width: 150px !important; }
}
</style>
</head>
<body style="margin:0;padding:0;background:${PAGE};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${PAGE};">
<tr>
<td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;">
<tr>
<td style="padding:32px 32px 16px;">
${text}
</td>
</tr>
<tr>
<td style="padding:0;background:${CANVAS};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${CANVAS};">
<tr>
<td class="em-sig-text" valign="middle" style="padding:16px 8px 16px 28px;">
<img src="${monogramUrl}" width="44" height="32" alt="" style="display:block;width:44px;height:32px;border:0;">
<p class="em-sig-name" style="margin:12px 0 0;font-family:${SERIF};font-size:19px;line-height:1.25;color:${CREAM};">${escapeHtml(signOff)}</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:10px;"><tr><td style="width:36px;height:2px;background:${GOLD};font-size:0;line-height:0;">&nbsp;</td></tr></table>
<p style="margin:10px 0 0;font-family:${SANS};font-size:13px;line-height:1.45;color:${CREAM_MUTED};">${titles}</p>
</td>
<td class="em-portrait-cell" width="180" valign="bottom" style="padding:0;width:180px;">
<img class="em-portrait" src="${portraitUrl}" width="180" height="190" alt="${escapeHtml(signOff)}" style="display:block;width:180px;height:190px;border:0;color:${CREAM};font-family:${SANS};font-size:12px;">
</td>
</tr>
</table>
</td>
</tr>
</table>
<p style="margin:16px 0 0;font-family:${SANS};font-size:12px;line-height:1.4;color:${MUTED};"><a href="${siteUrl}" style="color:${MUTED};text-decoration:underline;">${escapeHtml(siteLabel)}</a></p>
</td>
</tr>
</table>
</body>
</html>
`;
}
