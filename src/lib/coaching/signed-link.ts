import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Links in emails that act on one saved row, without an account:
 *   decision  Erika's accept and decline buttons (application id)
 *   start     the athlete's payment button (application id)
 *   invite    the application form for one person on the waitlist (waitlist id)
 *   login     Erika's link to the waitlist page
 *   session   her cookie after that
 * The address holds the id, the time it stops working and a signature, so it
 * cannot be guessed or changed. The key is derived from a secret the server
 * already has.
 */
export type LinkPurpose = "decision" | "start" | "invite" | "login" | "session";

const TOKEN = /^([0-9a-z-]{1,36})\.([0-9a-z]{1,9})\.([A-Za-z0-9_-]{43})$/;

function signature(purpose: LinkPurpose, id: string, expires: string): string {
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!secret) throw new Error("signed links need SUPABASE_SERVICE_ROLE_KEY");
  const key = createHmac("sha256", secret).update("signed-link:v1").digest();
  return createHmac("sha256", key).update(`${purpose}:${id}:${expires}`).digest("base64url");
}

export function createSignedToken(purpose: LinkPurpose, id: string, expiresAt: Date): string {
  const expires = Math.floor(expiresAt.getTime() / 1000).toString(36);
  return `${id}.${expires}.${signature(purpose, id, expires)}`;
}

export type SignedLink =
  | { valid: true; expired: boolean; id: string; expiresAt: Date }
  | { valid: false };

export function readSignedToken(
  purpose: LinkPurpose,
  token: string,
  now: Date = new Date()
): SignedLink {
  const match = TOKEN.exec(token);
  if (!match) return { valid: false };
  const [, id, expires, given] = match;
  const wanted = Buffer.from(signature(purpose, id, expires));
  const received = Buffer.from(given);
  if (wanted.length !== received.length || !timingSafeEqual(wanted, received)) {
    return { valid: false };
  }
  const expiresAt = new Date(parseInt(expires, 36) * 1000);
  return { valid: true, expired: expiresAt.getTime() <= now.getTime(), id, expiresAt };
}
