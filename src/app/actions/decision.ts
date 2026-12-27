"use server";

import { headers } from "next/headers";
import { coachCopy } from "@/content/coach-copy";
import {
  PLACE_KEPT_DAYS,
  endOfEasternDay,
  formatDayAndTime,
  formatDayAndTimeHu,
} from "@/lib/coaching/dates";
import { getInquiry, moveInquiry, type InquiryStatus } from "@/lib/coaching/inquiries";
import {
  acceptedFacts,
  composedMessage,
  recipientOf,
  subjects,
} from "@/lib/coaching/letters";
import { isMonthlyService } from "@/lib/coaching/monthly-services";
import { createSignedToken, readSignedToken } from "@/lib/coaching/signed-link";
import { getMonthlyPaymentLink } from "@/lib/coaching/stripe-links";
import { sendLetter } from "@/lib/email/coaching";
import { fill } from "@/lib/email/message";
import { isAllowedRequestOrigin } from "@/lib/security/origin-check";
import { getLinkBase } from "@/lib/seo/site-url";

const copy = coachCopy.decision;
const MAX_LETTER = 5000;
/** Erika can still change her mind until the first payment. */
const OPEN: readonly string[] = ["new", "accepted", "declined"];

type Decision = { answer: string; program: string; text: string };

/** Sends Erika's answer to an application, from the page her button opened. */
export async function sendDecision(
  token: string,
  { answer, program, text }: Decision
): Promise<{ error: string } | { done: string }> {
  const failed = { error: coachCopy.letter.error };
  try {
    if (!isAllowedRequestOrigin(await headers())) return failed;
    if (typeof token !== "string" || typeof text !== "string") return failed;
    if (!text.trim()) return { error: coachCopy.letter.empty };
    if (text.length > MAX_LETTER) return failed;

    const link = readSignedToken("decision", token);
    if (!link.valid || link.expired) return { error: copy.invalid };

    const inquiry = await getInquiry(link.id);
    if (!inquiry) return { error: copy.invalid };
    if (!OPEN.includes(inquiry.status)) {
      return { error: fill(copy.paid, { name: inquiry.full_name }) };
    }
    const to = recipientOf(inquiry);

    if (answer === "decline") {
      if (!(await moveInquiry(inquiry.id, OPEN, "declined"))) return failed;
      const sent = await sendLetter(to, {
        subject: subjects.declined(to),
        message: composedMessage(text),
      });
      if (sent) return { done: copy.sentDecline };
    } else if (answer === "accept" && isMonthlyService(program)) {
      if (!getMonthlyPaymentLink(program)) return { error: copy.noPaymentLink };
      const until = endOfEasternDay(new Date(), PLACE_KEPT_DAYS);
      const deadline = formatDayAndTime(until);
      const startUrl = `${getLinkBase()}/start/${createSignedToken("start", inquiry.id, until)}`;
      if (!(await moveInquiry(inquiry.id, OPEN, "accepted", { service_interest: program }))) {
        return failed;
      }
      const sent = await sendLetter(to, {
        subject: subjects.accepted(to, program),
        message: composedMessage(text, acceptedFacts(to, program, { startUrl, deadline })),
        legal: true,
      });
      if (sent) return { done: fill(copy.sentAccept, { deadline: formatDayAndTimeHu(until) }) };
    } else {
      return failed;
    }

    // The letter did not go out, so the application stays where it was.
    await moveInquiry(inquiry.id, ["accepted", "declined"], inquiry.status as InquiryStatus, {
      service_interest: inquiry.service_interest ?? undefined,
    });
    return failed;
  } catch (err) {
    console.error("decision failed", {
      message: err instanceof Error ? err.message : String(err),
    });
    return failed;
  }
}
