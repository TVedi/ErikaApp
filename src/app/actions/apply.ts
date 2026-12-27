"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { isAllowedRequestOrigin } from "@/lib/security/origin-check";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { isTurnstileEnabled, verifyTurnstileToken } from "@/lib/security/turnstile";
import { applyFormSchema, bookingFormSchema } from "@/lib/validation/apply-form";
import { sendApplicationEmails, sendBookingEmails } from "@/lib/email/notify";
import { isMonthlyService } from "@/lib/coaching/monthly-services";
import { readInvite, stampWaitlistEntry } from "@/lib/coaching/waitlist";
import { attempt } from "@/lib/email/mailer";
import { areApplicationsOpen, isCoachingOpen } from "@/lib/enrollment";
import {
  TECHNIQUE_REVIEW,
  getTechniqueReviewPaymentLink,
  stripeCheckoutUrl,
} from "@/lib/marketing/technique-review-payment";
import { apply, applyV2 } from "@/content/copy";

const GENERIC_ERROR = "Something went wrong. Please try again.";

/**
 * Saved with every booking: what the first checkbox said. The row's created_at
 * is the time it was accepted.
 */
function bookingNote(isMinor: boolean): string {
  const { terms, guardian } = applyV2.consents;
  return `Technique Review booking, sent to payment. Accepted on the form: "${isMinor ? guardian.terms : terms}"`;
}

function getClientIp(headerStore: Headers): string {
  return (
    headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerStore.get("x-real-ip") ||
    "unknown"
  );
}

export async function submitCoachingInquiry(
  raw: Record<string, unknown>
): Promise<{ error?: string; checkoutUrl?: string }> {
  const headerStore = await headers();

  if (!isAllowedRequestOrigin(headerStore)) {
    return { error: GENERIC_ERROR };
  }

  const ip = getClientIp(headerStore);
  if (!checkRateLimit(`apply:${ip}`, 5, 60_000)) {
    return { error: GENERIC_ERROR };
  }

  // A personal invitation from the waitlist opens the form while places are full.
  const invitedId = readInvite(raw.invite);
  if (
    invitedId === null &&
    (!areApplicationsOpen() ||
      (isMonthlyService(raw.service_interest) && !isCoachingOpen()))
  ) {
    return { error: apply.closedError };
  }

  // Honeypot: looks like success to a bot, nothing is saved. Logged so a
  // dropped submission is visible in the Vercel runtime logs.
  if (typeof raw.website === "string" && raw.website.trim() !== "") {
    console.warn("application honeypot filled, nothing saved", {
      length: raw.website.trim().length,
    });
    redirect("/thank-you");
  }

  const paymentLink = getTechniqueReviewPaymentLink();
  if (paymentLink && raw.service_interest === TECHNIQUE_REVIEW) {
    return bookTechniqueReview(raw, paymentLink);
  }

  const parsed = applyFormSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: GENERIC_ERROR };
  }

  const data = parsed.data;

  if (isTurnstileEnabled()) {
    const valid = await verifyTurnstileToken(data.turnstile_token ?? "");
    if (!valid) {
      return { error: GENERIC_ERROR };
    }
  }

  try {
    const supabase = createAdminClient();
    const { data: saved, error } = await supabase.from("coaching_inquiries").insert({
      full_name: data.full_name,
      email: data.email,
      location: data.location,
      athlete_age: data.athlete_age,
      guardian_name: data.guardian_name || null,
      guardian_email: data.guardian_email || null,
      athlete_level: data.athlete_level,
      service_interest: data.service_interest,
      event_focus: data.event_focus,
      best_500m: data.best_500m,
      best_2000m: data.best_2000m,
      times_context: data.times_context,
      recent_result: data.recent_result,
      years_paddling: data.years_paddling,
      sessions_per_week: data.sessions_per_week,
      hours_per_week: data.hours_per_week,
      structured_plan: data.structured_plan === "yes",
      has_coach: data.has_coach === "yes",
      additional_support: data.additional_support || null,
      water_access: data.water_access,
      gym_access: data.gym_access === "yes",
      uses_device: data.uses_device === "yes",
      device_platform: data.device_platform || null,
      shares_data: data.shares_data === "yes",
      training_company: data.training_company || null,
      has_video: data.has_video ? data.has_video === "yes" : null,
      improvement_goal: data.improvement_goal,
      has_target_race: data.has_target_race === "yes",
      target_race: data.target_race || null,
      current_challenge: data.current_challenge,
      committed_sessions: data.committed_sessions,
      willing_feedback: data.willing_feedback === "yes",
      why_interested: data.why_interested,
      message: data.message || null,
      medical_disclaimer_accepted: true,
      privacy_consent: true,
      status: "new",
    })
      .select("id")
      .single();

    if (error || !saved) {
      console.error("coaching_inquiry insert failed", {
        code: error?.code,
        message: error?.message,
        details: error?.details,
        hint: error?.hint,
      });
      return { error: GENERIC_ERROR };
    }

    if (invitedId) {
      await attempt("waitlist applied stamp", () =>
        stampWaitlistEntry(invitedId, { applied_at: new Date().toISOString() })
      );
    }
    await sendApplicationEmails(parsed.data, String(saved.id));
  } catch (err) {
    console.error("coaching_inquiry threw", {
      message: err instanceof Error ? err.message : String(err),
    });
    return { error: GENERIC_ERROR };
  }

  redirect("/thank-you");
}

/** Saves the short form's answers and returns the payment page to open next. */
async function bookTechniqueReview(
  raw: Record<string, unknown>,
  paymentLink: string
): Promise<{ error?: string; checkoutUrl?: string }> {
  const parsed = bookingFormSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: GENERIC_ERROR };
  }

  const data = parsed.data;

  if (isTurnstileEnabled()) {
    const valid = await verifyTurnstileToken(data.turnstile_token ?? "");
    if (!valid) {
      return { error: GENERIC_ERROR };
    }
  }

  const isMinor = data.athlete_age < 18;
  const guardianName = isMinor ? data.guardian_name || null : null;
  const guardianEmail = isMinor ? data.guardian_email || null : null;

  try {
    const supabase = createAdminClient();
    const { data: saved, error } = await supabase
      .from("coaching_inquiries")
      .insert({
        full_name: data.full_name,
        email: data.email,
        location: data.location,
        athlete_age: data.athlete_age,
        guardian_name: guardianName,
        guardian_email: guardianEmail,
        athlete_level: data.athlete_level,
        service_interest: data.service_interest,
        event_focus: data.event_focus,
        message: bookingNote(isMinor),
        medical_disclaimer_accepted: true,
        privacy_consent: true,
        status: "new",
      })
      .select("id")
      .single();

    if (error || !saved) {
      console.error("technique_review booking insert failed", {
        code: error?.code,
        message: error?.message,
        details: error?.details,
        hint: error?.hint,
      });
      return { error: GENERIC_ERROR };
    }

    await sendBookingEmails({
      ...data,
      guardian_name: guardianName,
      guardian_email: guardianEmail,
    });

    return {
      checkoutUrl: stripeCheckoutUrl(paymentLink, {
        // Under 18 the parent pays, so the receipt goes to the parent.
        email: guardianEmail ?? data.email,
        bookingId: String(saved.id),
      }),
    };
  } catch (err) {
    console.error("technique_review booking threw", {
      message: err instanceof Error ? err.message : String(err),
    });
    return { error: GENERIC_ERROR };
  }
}
