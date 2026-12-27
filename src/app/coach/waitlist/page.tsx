import type { Metadata } from "next";
import { CoachPage } from "@/components/coach/coach-page";
import { LoginRequest } from "@/components/coach/login-request";
import { WaitlistRow } from "@/components/coach/waitlist-row";
import { coachCopy } from "@/content/coach-copy";
import { isCoachSignedIn } from "@/lib/coaching/coach-session";
import {
  PLACE_KEPT_DAYS,
  endOfEasternDay,
  formatDayAndTime,
  formatDayHu,
} from "@/lib/coaching/dates";
import { recipientOf } from "@/lib/coaching/letters";
import { getCoachingWaitlist } from "@/lib/coaching/waitlist";
import { fill } from "@/lib/email/message";

const copy = coachCopy.waitlist;

export const metadata: Metadata = { title: copy.title, robots: { index: false } };

/** Erika's list of the people waiting for a coaching place, first in line on top. */
export default async function CoachWaitlistPage({
  searchParams,
}: {
  searchParams: Promise<{ link?: string }>;
}) {
  if (!(await isCoachSignedIn())) {
    return (
      <CoachPage title={copy.loginTitle}>
        <LoginRequest expired={(await searchParams).link === "expired"} />
      </CoachPage>
    );
  }

  const entries = await getCoachingWaitlist();
  const deadline = formatDayAndTime(endOfEasternDay(new Date(), PLACE_KEPT_DAYS));
  return (
    <CoachPage title={copy.title}>
      <p className="text-muted-foreground">{entries.length > 0 ? copy.intro : copy.empty}</p>
      <ol className="coach-list">
        {entries.map((entry) => {
          const name = entry.full_name || entry.email;
          const dates = [
            [copy.joined, entry.created_at],
            [copy.invited, entry.invited_at],
            [copy.applied, entry.applied_at],
          ].flatMap(([label, value]) =>
            value ? [`${label}: ${formatDayHu(new Date(value))}`] : []
          );
          return (
            <WaitlistRow
              key={entry.id}
              id={entry.id}
              name={name}
              details={[
                entry.athlete_age !== null && fill(copy.age, { age: String(entry.athlete_age) }),
                entry.guardian_name && fill(copy.guardian, { name: entry.guardian_name }),
                entry.email,
              ]
                .filter(Boolean)
                .join(", ")}
              dates={dates}
              invited={entry.invited_at !== null}
              to={recipientOf({ ...entry, full_name: name })}
              deadline={deadline}
            />
          );
        })}
      </ol>
    </CoachPage>
  );
}
