/**
 * A legal page whose text is stored as HTML in src/content/legal/ (the Terms,
 * the Privacy Policy and the Medical Disclaimer, moved from Termly). The HTML
 * is our own static content, so rendering it directly is safe.
 */
export function LegalHtml({
  title,
  lastUpdated,
  html,
}: {
  title: string;
  lastUpdated: string;
  html: string;
}) {
  return (
    <article>
      <h1 className="text-3xl font-bold text-foreground">{title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">{lastUpdated}</p>
      <div className="legal-html-body" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
