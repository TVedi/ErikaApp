"use server";

import { headers } from "next/headers";
import { coachCopy } from "@/content/coach-copy";
import { createLoginToken, isCoachSignedIn } from "@/lib/coaching/coach-session";
import {
  PLACE_KEPT_DAYS,
  endOfEasternDay,
  formatDayAndTime,
  formatDayAndTimeHu,
} from "@/lib/coaching/dates";
import { composedMessage, invitedFacts, recipientOf, subjects } from "@/lib/coaching/letters";
import { createSignedToken } from "@/lib/coaching/signed-link";
import { getWaitlistEntry, stampWaitlistEntry } from "@/lib/coaching/waitlist";
import { sendCoachLogin, sendLetter } from "@/lib/email/coaching";
import { fill } from "@/lib/email/message";
import { isAllowedRequestOrigin } from "@/lib/security/origin-check";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { getLinkBase } from "@/lib/seo/site-url";

const copy = coachCopy.waitlist;

/** Emails the sign-in link. It always goes to Erika's own inbox, whoever asks. */
export async function requestCoachLogin(): Promise<{ sent: boolean }> {
  try {
    if (!isAllowedRequestOrigin(await headers())) return { sent: false };
    if (!checkRateLimit("coach-login", 3, 10 * 60_000)) return { sent: false };
    return { sent: await sendCoachLogin(`${getLinkBase()}/coach/login/${createLoginToken()}`) };
  } catch (err) {
    console.error("coach login failed", {
      message: err instanceof Error ? err.message : String(err),
    });
    return { sent: false };
  }
}

/** Sends one person on the coaching waitlist their own application link. */
export async function sendInvitation(
  entryId: string,
  text: string
): Promise<{ error: string } | { done: string }> {
  const failed = { error: coachCopy.letter.error };
  try {
    if (!isAllowedRequestOrigin(await headers())) return failed;
    if (!(await isCoachSignedIn())) return { error: copy.loginExpired };
    if (typeof entryId !== "string" || typeof text !== "string" || text.length > 5000) {
      return failed;
    }
    if (!text.trim()) return { error: coachCopy.letter.empty };

    const entry = await getWaitlistEntry(entryId);
    if (!entry) return failed;
    const to = recipientOf({ ...entry, full_name: entry.full_name ?? "" });
    const until = endOfEasternDay(new Date(), PLACE_KEPT_DAYS);
    const applyUrl = `${getLinkBase()}/invite/${createSignedToken("invite", entry.id, until)}`;

    // Marked first: if that fails nothing goes out, so nobody gets the letter
    // twice. A new invitation can be used again, also after an earlier application.
    await stampWaitlistEntry(entry.id, {
      invited_at: new Date().toISOString(),
      applied_at: null,
    });
    const sent = await sendLetter(to, {
      subject: subjects.invited(to),
      message: composedMessage(
        text,
        invitedFacts(to, { applyUrl, deadline: formatDayAndTime(until) })
      ),
    });
    if (!sent) {
      // The letter did not go out, so the entry stays as it was.
      await stampWaitlistEntry(entry.id, {
        invited_at: entry.invited_at,
        applied_at: entry.applied_at,
      });
      return failed;
    }
    return { done: fill(copy.sent, { deadline: formatDayAndTimeHu(until) }) };
  } catch (err) {
    console.error("invitation failed", {
      message: err instanceof Error ? err.message : String(err),
    });
    return failed;
  }
}
