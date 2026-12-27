import { emails } from "@/content/copy";
import type { MonthlyService } from "@/lib/coaching/monthly-services";
import { fill, firstName, type Block, type Message } from "@/lib/email/message";

/**
 * The words of every letter in the coaching process. No server code here: the
 * page where Erika reads a letter before sending it uses the same functions as
 * the email, so what she sees is what goes out.
 */
export type Person = {
  full_name: string;
  athlete_age: number | null;
  email: string;
  guardian_name: string | null;
  guardian_email: string | null;
  location?: string | null;
};

export type Recipient = {
  /** Under 18: every letter is written to the parent, with a copy to the athlete. */
  minor: boolean;
  to: string;
  cc?: string;
  /** First name of the person the letter is addressed to. */
  name: string;
  /** First name of the athlete, for the sentences. */
  athlete: string;
  /** Full name of the athlete, for the subject line. */
  athleteFull: string;
};

export function recipientOf(person: Person): Recipient {
  const athleteFull = person.full_name.trim();
  const athlete = firstName(athleteFull, person.location);
  const guardianEmail = person.guardian_email?.trim() ?? "";
  if (person.athlete_age !== null && person.athlete_age < 18 && guardianEmail) {
    return {
      minor: true,
      to: guardianEmail,
      cc: person.email.trim(),
      name: firstName(person.guardian_name ?? "", person.location) || athlete,
      athlete,
      athleteFull,
    };
  }
  return { minor: false, to: person.email.trim(), name: athlete, athlete, athleteFull };
}

export function programName(program: MonthlyService): string {
  return emails.programs[program].name;
}

/** The part of a letter Erika can rewrite: paragraphs with an empty line between them. */
export function splitParagraphs(text: string): string[] {
  return text
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

/** The opening of the acceptance, before the fixed facts. Erika can rewrite it. */
export function acceptedOpening(to: Recipient, program: MonthlyService): string {
  const values = { name: to.name, athlete: to.athlete, program: programName(program) };
  const intro = to.minor ? emails.acceptedGuardian.intro : emails.accepted.intro;
  return `${fill(emails.accepted.greeting, values)}\n\n${fill(intro, values)}`;
}

/** What the acceptance always says: program, price, agreement, button, deadline, attachments. */
export function acceptedFacts(
  to: Recipient,
  program: MonthlyService,
  { startUrl, deadline }: { startUrl: string; deadline: string }
): Block[] {
  const { accepted, acceptedGuardian, programs } = emails;
  const letter = to.minor ? { ...accepted, ...acceptedGuardian } : accepted;
  const { price, includes } = programs[program];
  return [
    fill(letter.includes, { includes }),
    fill(letter.price, { price }),
    letter.agreement,
    { button: { label: accepted.button, href: startUrl } },
    fill(letter.deadline, { deadline }),
    emails.attached,
  ];
}

/** The whole answer when Erika declines. She can rewrite all of it. */
export function declinedText(to: Recipient): string {
  const { declined, declinedGuardian } = emails;
  const values = { name: to.name, athlete: to.athlete };
  const body = to.minor ? declinedGuardian.body : declined.body;
  return [declined.greeting, ...body].map((part) => fill(part, values)).join("\n\n");
}

export function invitedOpening(to: Recipient): string {
  const values = { name: to.name, athlete: to.athlete };
  const intro = to.minor ? emails.invitedGuardian.intro : emails.invited.intro;
  return `${fill(emails.invited.greeting, values)}\n\n${fill(intro, values)}`;
}

export function invitedFacts(
  to: Recipient,
  { applyUrl, deadline }: { applyUrl: string; deadline: string }
): Block[] {
  const letter = to.minor ? { ...emails.invited, ...emails.invitedGuardian } : emails.invited;
  const values = { athlete: to.athlete, deadline };
  return [
    fill(letter.how, values),
    { button: { label: emails.invited.button, href: applyUrl } },
    fill(letter.deadline, values),
    fill(letter.outro, values),
  ];
}

export const subjects = {
  accepted: (to: Recipient, program: MonthlyService) =>
    fill(to.minor ? emails.acceptedGuardian.subject : emails.accepted.subject, {
      athlete: to.athleteFull,
      program: programName(program),
    }),
  declined: (to: Recipient) =>
    to.minor
      ? fill(emails.declinedGuardian.subject, { athlete: to.athleteFull })
      : emails.declined.subject,
  invited: (to: Recipient) =>
    to.minor
      ? fill(emails.invitedGuardian.subject, { athlete: to.athleteFull })
      : emails.invited.subject,
  reviewPaid: (to: Recipient) =>
    to.minor
      ? fill(emails.reviewPaidGuardian.subject, { athlete: to.athleteFull })
      : emails.reviewPaid.subject,
  welcome: (program: MonthlyService) =>
    fill(emails.welcome.subject, { program: programName(program) }),
  canceled: () => emails.canceled.subject,
};

/** After a paid Technique Review. */
export function reviewPaidMessage(to: Recipient): Message {
  const letter = to.minor
    ? { ...emails.reviewPaid, ...emails.reviewPaidGuardian }
    : emails.reviewPaid;
  const values = { name: to.name, athlete: to.athlete };
  return {
    greeting: fill(letter.greeting, values),
    paragraphs: [
      fill(letter.intro, values),
      letter.next,
      letter.question,
      emails.attached,
      fill(letter.outro, values),
    ],
  };
}

/** After the first monthly payment. */
export function welcomeMessage(
  to: Recipient,
  program: MonthlyService,
  portalUrl: string | null
): Message {
  const letter = to.minor ? { ...emails.welcome, ...emails.welcomeGuardian } : emails.welcome;
  const values = {
    name: to.name,
    athlete: to.athlete,
    price: emails.programs[program].price,
    portal: portalUrl ?? "",
  };
  return {
    greeting: fill(letter.greeting, values),
    paragraphs: [
      fill(letter.intro, values),
      letter.call,
      letter.paymentsTitle,
      {
        list: letter.payments
          .filter((item) => portalUrl !== null || !item.includes("{portal}"))
          .map((item) => fill(item, values)),
      },
      emails.attached,
      fill(letter.outro, values),
    ],
  };
}

/** When a monthly subscription is canceled. */
export function canceledMessage(to: Recipient, program: string, until: string): Message {
  const letter = to.minor ? { ...emails.canceled, ...emails.canceledGuardian } : emails.canceled;
  const values = { name: to.name, athlete: to.athlete, program, date: until };
  return {
    greeting: fill(letter.greeting, values),
    paragraphs: [
      fill(letter.intro, values),
      fill(letter.until, values),
      letter.thanks,
      letter.mistake,
    ],
  };
}

/** A rewritten opening and the fixed part, as one message. */
export function composedMessage(text: string, facts: readonly Block[] = []): Message {
  const [greeting = "", ...paragraphs] = splitParagraphs(text);
  return { greeting, paragraphs: [...paragraphs, ...facts] };
}
