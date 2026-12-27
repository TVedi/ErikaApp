import { buttonHtml, escapeHtml } from "@/lib/email/confirmation-html";

export type NoticeButton = { label: string; href: string; primary?: boolean };

type NoticeHtmlInput = {
  intro: string;
  answers?: readonly (readonly [label: string, value: string])[];
  buttons: readonly NoticeButton[];
  buttonHint?: string;
  outro: string;
};

const SANS = "Arial, Helvetica, sans-serif";
const PAGE = "#f3efe7";
const TEXT = "#1f2a27";
const MUTED = "#5d6360";
const LINE = "#e4ddcf";

/** Erika's notices that carry a button: the answers in rows, the buttons under them. */
export function noticeHtml({
  intro,
  answers = [],
  buttons,
  buttonHint,
  outro,
}: NoticeHtmlInput): string {
  const paragraph = (value: string, color = TEXT, size = 16) =>
    `<p style="margin:0 0 16px;font-family:${SANS};font-size:${size}px;line-height:1.5;color:${color};">${escapeHtml(value)}</p>`;
  const rows = answers
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 0;border-top:1px solid ${LINE};font-family:${SANS};"><span style="display:block;font-size:13px;line-height:1.4;color:${MUTED};">${escapeHtml(label)}</span><span style="display:block;margin-top:2px;font-size:16px;line-height:1.5;color:${TEXT};">${escapeHtml(value).replace(/\r?\n/g, "<br>")}</span></td></tr>`
    )
    .join("\n");
  const cells = buttons
    .map(
      ({ primary, ...button }) =>
        `<td style="padding:0 12px 0 0;">${buttonHtml(button, {
          padding: "14px 22px",
          ...(primary ? { background: "#0c4843" } : { background: "#e9e2d3", color: TEXT }),
        })}</td>`
    )
    .join("");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
</head>
<body style="margin:0;padding:0;background:${PAGE};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${PAGE};">
<tr>
<td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:12px;">
<tr>
<td style="padding:28px 28px 12px;">
${paragraph(intro)}
${rows ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px;border-bottom:1px solid ${LINE};">\n${rows}\n</table>` : ""}
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>${cells}</tr></table>
${buttonHint ? paragraph(buttonHint, MUTED, 14) : ""}
${paragraph(outro, MUTED, 14)}
</td>
</tr>
</table>
</td>
</tr>
</table>
</body>
</html>
`;
}
