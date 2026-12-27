import { applyV2, emails, speakingInvite, waitlist, withdrawal } from "@/content/copy";
import { isMonthlyService } from "@/lib/coaching/monthly-services";
import { createSignedToken } from "@/lib/coaching/signed-link";
import { attempt, getMailer } from "@/lib/email/mailer";
import { firstName, type Message } from "@/lib/email/message";
import { noticeHtml, type NoticeButton } from "@/lib/email/notice-html";
import { getLinkBase } from "@/lib/seo/site-url";
import type { WaitlistInterest } from "@/lib/waitlist-interests";

type Option = { readonly value: string; readonly label: string };
type FieldSpec = { name: string; label: string; options?: readonly Option[] };

const {
  contact,
  athleteLevel,
  coachingInterest,
  eventDistance,
  performance,
  trainingBackground,
  trainingEnvironment,
  goals,
  challenge,
  commitment,
  finalQuestions,
  yesNo,
} = applyV2;

/** Form order. Every label and option label is read from applyV2. */
const FIELDS: readonly FieldSpec[] = [
  { name: "full_name", label: contact.fields.fullName },
  { name: "email", label: contact.fields.email },
  { name: "location", label: contact.fields.country },
  { name: "athlete_age", label: contact.fields.age },
  { name: "guardian_name", label: contact.fields.guardianName },
  { name: "guardian_email", label: contact.fields.guardianEmail },
  { name: "athlete_level", label: athleteLevel.question, options: athleteLevel.options },
  {
    name: "service_interest",
    label: coachingInterest.question,
    options: coachingInterest.options,
  },
  { name: "event_focus", label: eventDistance.question, options: eventDistance.options },
  { name: "best_500m", label: performance.fields.best500m },
  { name: "best_2000m", label: performance.fields.best2000m },
  { name: "times_context", label: performance.fields.timesContext },
  { name: "recent_result", label: performance.fields.recentResult },
  { name: "years_paddling", label: trainingBackground.fields.yearsPaddling },
  { name: "sessions_per_week", label: trainingBackground.fields.sessionsPerWeek },
  { name: "hours_per_week", label: trainingBackground.fields.hoursPerWeek },
  {
    name: "structured_plan",
    label: trainingBackground.fields.structuredPlan,
    options: yesNo,
  },
  { name: "has_coach", label: trainingBackground.fields.hasCoach, options: yesNo },
  { name: "additional_support", label: trainingBackground.fields.additionalSupport },
  {
    name: "water_access",
    label: trainingEnvironment.fields.waterAccess,
    options: trainingEnvironment.waterAccessOptions,
  },
  { name: "gym_access", label: trainingEnvironment.fields.gymAccess, options: yesNo },
  { name: "uses_device", label: trainingEnvironment.fields.usesDevice, options: yesNo },
  {
    name: "device_platform",
    label: trainingEnvironment.fields.devicePlatform,
    options: trainingEnvironment.deviceOptions,
  },
  { name: "shares_data", label: trainingEnvironment.fields.sharesData, options: yesNo },
  {
    name: "training_company",
    label: trainingEnvironment.fields.trainingCompany,
    options: trainingEnvironment.companyOptions,
  },
  { name: "has_video", label: trainingEnvironment.fields.hasVideo, options: yesNo },
  { name: "improvement_goal", label: goals.fields.improvementGoal },
  { name: "has_target_race", label: goals.fields.hasTargetRace, options: yesNo },
  { name: "target_race", label: goals.fields.targetRace },
  { name: "current_challenge", label: challenge.fields.currentChallenge },
  { name: "committed_sessions", label: commitment.fields.committedSessions },
  { name: "willing_feedback", label: commitment.fields.willingFeedback, options: yesNo },
  { name: "why_interested", label: finalQuestions.fields.whyInterested },
  { name: "message", label: finalQuestions.fields.anythingElse },
];

/** Human-readable value, or null when the field was empty or not asked. */
function displayValue(field: FieldSpec, raw: unknown): string | null {
  if (raw === undefined || raw === null) return null;
  const value = String(raw).trim();
  if (value === "") return null;
  return field.options?.find((opt) => opt.value === value)?.label ?? value;
}

function applicantMessage(fullName: string, location: string): Message {
  return {
    greeting: emails.applicant.greeting.replace("{name}", firstName(fullName, location)),
    paragraphs: emails.applicant.body,
  };
}

function guardianMessage(
  guardianName: string,
  athleteName: string,
  location: string,
  copy: { greeting: string; body: readonly string[] } = emails.guardian
): Message {
  return {
    greeting: guardianName
      ? copy.greeting.replace("{name}", firstName(guardianName, location))
      : "Hello,",
    paragraphs: copy.body.map((paragraph) =>
      paragraph.replace("{athlete}", athleteName)
    ),
  };
}

type Answer = readonly [label: string, value: string];

function answers(fields: readonly FieldSpec[], data: Record<string, unknown>): Answer[] {
  return fields.flatMap((field) => {
    const value = displayValue(field, data[field.name]);
    return value === null ? [] : [[field.label, value] as const];
  });
}

function answerLines(list: readonly Answer[]): string[] {
  return list.map(([label, value]) => `${label}: ${value}`);
}

/** Erika's copy of an application, with her two buttons for a monthly program. */
function coachNotice(data: Record<string, unknown>, inquiryId: string) {
  const { intro, replyHint, decisionHint } = emails.coach;
  const list = answers(FIELDS, data);
  if (!isMonthlyService(data.service_interest)) {
    return { text: [intro, "", ...answerLines(list), "", replyHint].join("\n") };
  }
  const buttons = decisionButtons(inquiryId);
  return {
    text: [
      intro,
      "",
      ...answerLines(list),
      "",
      ...buttons.map((button) => `${button.label}: ${button.href}`),
      decisionHint,
      "",
      replyHint,
    ].join("\n"),
    html: noticeHtml({ intro, answers: list, buttons, buttonHint: decisionHint, outro: replyHint }),
  };
}

/** How long Erika's accept and decline buttons work. */
const DECISION_LINK_DAYS = 90;

/** "Elfogadom" and "Elutasítom": both open the page where she sees the letter first. */
function decisionButtons(inquiryId: string): NoticeButton[] {
  const expiresAt = new Date(Date.now() + DECISION_LINK_DAYS * 24 * 60 * 60 * 1000);
  const page = `${getLinkBase()}/decision/${createSignedToken("decision", inquiryId, expiresAt)}`;
  return [
    { label: emails.coach.accept, href: `${page}?answer=accept`, primary: true },
    { label: emails.coach.decline, href: `${page}?answer=decline` },
  ];
}

/**
 * Sends the applicant a short confirmation and Erika the full application.
 * Never throws: by the time this runs the application is already saved, so an
 * email problem is logged and the applicant still reaches the thank-you page.
 */
export async function sendApplicationEmails(
  data: Record<string, unknown>,
  inquiryId: string
): Promise<void> {
  try {
    const mailer = getMailer("application");
    if (!mailer) return;

    const fullName = String(data.full_name ?? "").trim();
    const applicantEmail = typeof data.email === "string" ? data.email.trim() : "";
    const guardianEmail =
      typeof data.guardian_email === "string" ? data.guardian_email.trim() : "";
    const guardianName =
      typeof data.guardian_name === "string" ? data.guardian_name.trim() : "";
    const serviceField = FIELDS.find((field) => field.name === "service_interest");
    const service =
      (serviceField && displayValue(serviceField, data.service_interest)) ??
      String(data.service_interest ?? "");

    await Promise.all([
      attempt("applicant confirmation", async () => {
        if (!applicantEmail) return;
        const message = applicantMessage(fullName, String(data.location ?? ""));
        await mailer.sendToPublic({
          to: applicantEmail,
          subject: emails.applicant.subject,
          message,
        });
      }),
      attempt("coach notification", () =>
        mailer.sendToErika({
          subject: `${emails.coach.subjectPrefix} - ${fullName}, ${service}`,
          ...coachNotice(data, inquiryId),
          replyTo: guardianEmail || applicantEmail || mailer.notifyEmail,
        })
      ),
    ]);

    if (guardianEmail) {
      await attempt("guardian notification", async () => {
        const message = guardianMessage(
          guardianName,
          String(data.full_name ?? ""),
          String(data.location ?? "")
        );
        await mailer.sendToPublic({
          to: guardianEmail,
          subject: emails.guardian.subject.replace(
            "{athlete}",
            String(data.full_name ?? "")
          ),
          message,
        });
      });
    }
  } catch (err) {
    console.error("application emails failed", {
      message: err instanceof Error ? err.message : String(err),
    });
  }
}

/**
 * A Technique Review booking, sent before the athlete reaches the payment page.
 * Erika gets the answers, marked as not paid yet; for ages 13 to 17 the parent
 * is told as well. The athlete gets nothing here: Stripe sends the receipt once
 * the payment goes through. Never throws, for the same reason as above.
 */
export async function sendBookingEmails(
  data: Record<string, unknown>
): Promise<void> {
  try {
    const mailer = getMailer("booking");
    if (!mailer) return;
    const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
    const fullName = text(data.full_name);
    const guardianEmail = text(data.guardian_email);

    await Promise.all([
      attempt("booking coach notification", () =>
        mailer.sendToErika({
          subject: `${emails.bookingCoach.subjectPrefix} - ${fullName}`,
          text: [
            emails.bookingCoach.intro,
            "",
            ...answerLines(answers(FIELDS, data)),
            "",
            emails.bookingCoach.replyHint,
          ].join("\n"),
          replyTo: guardianEmail || text(data.email) || mailer.notifyEmail,
        })
      ),
      attempt("booking guardian notification", async () => {
        if (!guardianEmail) return;
        const message = guardianMessage(
          text(data.guardian_name),
          fullName,
          text(data.location),
          emails.bookingGuardian
        );
        await mailer.sendToPublic({
          to: guardianEmail,
          subject: emails.bookingGuardian.subject.replace("{athlete}", fullName),
          message,
        });
      }),
    ]);
  } catch (err) {
    console.error("booking emails failed", {
      message: err instanceof Error ? err.message : String(err),
    });
  }
}

/** "Coaching places, Training camps": the names shown on the form. */
function listNames(interests: readonly WaitlistInterest[]): string {
  return interests
    .map(
      (interest) =>
        waitlist.interests.find((option) => option.value === interest)?.label ?? interest
    )
    .join(", ");
}

function waitlistMessage(fullName: string, interests: readonly WaitlistInterest[]): Message {
  return {
    greeting: emails.waitlist.greeting.replace("{name}", firstName(fullName)),
    paragraphs: [
      emails.waitlist.intro,
      ...interests.map((interest) => emails.waitlist.lists[interest]),
      emails.waitlist.outro,
    ],
  };
}

function waitlistGuardianMessage(
  guardianName: string,
  athleteName: string,
  interests: readonly WaitlistInterest[]
): Message {
  const { greeting, signedUp, guardianNote, coachingNote, outro } = emails.waitlistGuardian;
  return {
    greeting: guardianName ? greeting.replace("{name}", firstName(guardianName)) : "Hello,",
    paragraphs: [
      signedUp.replace("{athlete}", athleteName).replace("{lists}", listNames(interests)),
      interests.includes("coaching") ? `${guardianNote} ${coachingNote}` : guardianNote,
      outro,
    ],
  };
}

type WaitlistEmailData = {
  email: string;
  full_name: string;
  athlete_age: number;
  guardian_name: string | null;
  guardian_email: string | null;
  /** Every ticked list the person is on now, including ones joined before. */
  interests: readonly WaitlistInterest[];
  /** The lists this sign-up added. */
  newInterests: readonly WaitlistInterest[];
};

function waitlistCoachText(data: WaitlistEmailData): string {
  const lines = [
    `${waitlist.fullName}: ${data.full_name}`,
    `${waitlist.email}: ${data.email}`,
    `${waitlist.ageLabel}: ${data.athlete_age}`,
    ...(data.guardian_name ? [`${waitlist.guardianName}: ${data.guardian_name}`] : []),
    ...(data.guardian_email ? [`${waitlist.guardianEmail}: ${data.guardian_email}`] : []),
    `${emails.waitlistCoach.listsLabel}: ${listNames(data.newInterests)}`,
  ];
  const alreadyOn = data.interests.filter((interest) => !data.newInterests.includes(interest));
  if (alreadyOn.length > 0) {
    lines.push(`${emails.waitlistCoach.alreadyOnLabel}: ${listNames(alreadyOn)}`);
  }
  if (data.newInterests.includes("coaching")) {
    lines.push("", `${emails.waitlistCoach.pageLabel}: ${getLinkBase()}/coach/waitlist`);
  }
  return [emails.waitlistCoach.intro, "", ...lines, "", emails.waitlistCoach.replyHint].join(
    "\n"
  );
}

/**
 * Confirms a "Stay connected" sign-up to the athlete, tells the named parent
 * or guardian for an athlete under 18, and sends Erika the details.
 * Never throws: the sign-up is already saved when this runs.
 */
export async function sendWaitlistEmails(data: WaitlistEmailData): Promise<void> {
  try {
    const mailer = getMailer("waitlist");
    if (!mailer) return;

    const message = waitlistMessage(data.full_name, data.interests);
    await Promise.all([
      attempt("waitlist confirmation", () =>
        mailer.sendToPublic({
          to: data.email,
          subject: emails.waitlist.subject,
          message,
        })
      ),
      attempt("waitlist notification", () =>
        mailer.sendToErika({
          subject: `${emails.waitlistCoach.subjectPrefix} - ${data.full_name}: ${listNames(data.newInterests)}`,
          text: waitlistCoachText(data),
          replyTo: data.email,
        })
      ),
    ]);

    const guardianEmail = data.guardian_email?.trim() ?? "";
    if (guardianEmail) {
      const guardianNote = waitlistGuardianMessage(
        data.guardian_name?.trim() ?? "",
        data.full_name,
        data.interests
      );
      await attempt("waitlist guardian notification", () =>
        mailer.sendToPublic({
          to: guardianEmail,
          subject: emails.waitlistGuardian.subject.replace("{athlete}", data.full_name),
          message: guardianNote,
        })
      );
    }
  } catch (err) {
    console.error("waitlist emails failed", {
      message: err instanceof Error ? err.message : String(err),
    });
  }
}

/** Speaking inquiry, in form order. Every label is read from speakingInvite. */
const SPEAKING_FIELDS: readonly FieldSpec[] = [
  { name: "full_name", label: speakingInvite.fields.fullName },
  { name: "organization", label: speakingInvite.fields.organization },
  { name: "email", label: speakingInvite.fields.email },
  { name: "event_name", label: speakingInvite.fields.eventName },
  { name: "event_date", label: speakingInvite.fields.eventDate },
  { name: "location", label: speakingInvite.fields.location },
  { name: "audience_size", label: speakingInvite.fields.audienceSize },
  {
    name: "event_format",
    label: speakingInvite.fields.format,
    options: speakingInvite.formatOptions,
  },
  { name: "looking_for", label: speakingInvite.fields.lookingFor },
  { name: "details", label: speakingInvite.fields.details },
];

function speakingCoachText(data: Record<string, unknown>): string {
  const lines = answerLines(answers(SPEAKING_FIELDS, data));
  return [emails.speakingCoach.intro, "", ...lines, "", emails.speakingCoach.replyHint].join(
    "\n"
  );
}

function speakingSenderMessage(fullName: string, eventName: string, location: string): Message {
  return {
    greeting: emails.speakingSender.greeting.replace("{name}", firstName(fullName, location)),
    paragraphs: emails.speakingSender.body.map((paragraph) =>
      paragraph.replace("{event}", eventName)
    ),
  };
}

/**
 * Sends the person who asked a confirmation of the speaking inquiry, and Erika
 * the full inquiry.
 * Never throws: the inquiry is already saved when this runs.
 */
export async function sendSpeakingInquiryEmails(
  data: Record<string, unknown>
): Promise<void> {
  try {
    const mailer = getMailer("speaking");
    if (!mailer) return;

    const fullName = String(data.full_name ?? "").trim();
    const organization = String(data.organization ?? "").trim();
    const eventName = String(data.event_name ?? "").trim();
    const senderEmail = typeof data.email === "string" ? data.email.trim() : "";

    await Promise.all([
      attempt("speaking confirmation", async () => {
        if (!senderEmail) return;
        const message = speakingSenderMessage(fullName, eventName, String(data.location ?? ""));
        await mailer.sendToPublic({
          to: senderEmail,
          subject: emails.speakingSender.subject,
          message,
        });
      }),
      attempt("speaking notification", () =>
        mailer.sendToErika({
          subject: `${emails.speakingCoach.subjectPrefix} - ${fullName}, ${organization}`,
          text: speakingCoachText(data),
          replyTo: senderEmail || mailer.notifyEmail,
        })
      ),
    ]);
  } catch (err) {
    console.error("speaking emails failed", {
      message: err instanceof Error ? err.message : String(err),
    });
  }
}

type WithdrawalNotice = {
  full_name: string;
  email: string;
  service: string;
  payment_date?: string;
  payment_reference?: string;
};

/** Withdrawal notice, in form order. Every label is read from withdrawal. */
const WITHDRAWAL_FIELDS: readonly FieldSpec[] = [
  { name: "full_name", label: withdrawal.fields.fullName },
  { name: "email", label: withdrawal.fields.email },
  {
    name: "service",
    label: withdrawal.fields.service,
    options: withdrawal.serviceOptions,
  },
  { name: "payment_date", label: withdrawal.fields.paymentDate.replace(" (optional)", "") },
  {
    name: "payment_reference",
    label: withdrawal.fields.paymentReference.replace(" (optional)", ""),
  },
];

/**
 * Sends Erika the withdrawal notice and the customer its receipt, with the
 * content and the time of arrival, as EU law requires. The notice is not saved
 * anywhere else, so this returns false when Erika's copy could not be sent and
 * the form then asks the customer to email the notice instead.
 */
export async function sendWithdrawalEmails(
  data: WithdrawalNotice,
  receivedAt: string
): Promise<boolean> {
  try {
    const mailer = getMailer("withdrawal");
    if (!mailer) return false;

    const values: Record<string, unknown> = data;
    const lines = answerLines(answers(WITHDRAWAL_FIELDS, values));
    const service = displayValue(WITHDRAWAL_FIELDS[2], data.service) ?? data.service;
    const copy = emails.withdrawalCoach;

    const delivered = await mailer.sendToErika({
      subject: `${copy.subjectPrefix} - ${data.full_name}, ${service}`,
      text: [
        copy.intro,
        "",
        `${copy.receivedLabel}: ${receivedAt}`,
        ...lines,
        "",
        copy.replyHint,
      ].join("\n"),
      replyTo: data.email,
    });
    if (!delivered) return false;

    const message: Message = {
      greeting: emails.withdrawal.greeting.replace("{name}", data.full_name),
      paragraphs: [
        emails.withdrawal.received.replace("{time}", receivedAt),
        withdrawal.review.statement,
        ...lines,
        emails.withdrawal.outro,
      ],
    };
    await attempt("withdrawal receipt", () =>
      mailer.sendToPublic({
        to: data.email,
        subject: emails.withdrawal.subject,
        message,
      })
    );
    return true;
  } catch (err) {
    console.error("withdrawal emails failed", {
      message: err instanceof Error ? err.message : String(err),
    });
    return false;
  }
}
