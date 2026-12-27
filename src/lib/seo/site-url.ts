const FALLBACK_SITE_URL = "https://www.medveczkyperformance.com";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return FALLBACK_SITE_URL;
  try {
    return new URL(raw).origin;
  } catch {
    return FALLBACK_SITE_URL;
  }
}

/**
 * Base address for links in emails that must come back to the version of the
 * site that sent them. On a Vercel preview that is the preview's own address,
 * everywhere else the live site.
 */
export function getLinkBase(): string {
  const preview = process.env.VERCEL_BRANCH_URL?.trim();
  return process.env.VERCEL_ENV === "preview" && preview
    ? `https://${preview}`
    : getSiteUrl();
}
