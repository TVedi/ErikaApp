import type { Metadata } from "next";
import { CoachPage } from "@/components/coach/coach-page";
import { DecisionForm } from "@/components/coach/decision-form";
import { coachCopy } from "@/content/coach-copy";
import {
  PLACE_KEPT_DAYS,
  endOfEasternDay,
  formatDayAndTime,
  formatDayHu,
} from "@/lib/coaching/dates";
import { getInquiry } from "@/lib/coaching/inquiries";
import { recipientOf } from "@/lib/coaching/letters";
import { MONTHLY_SERVICES, isMonthlyService } from "@/lib/coaching/monthly-services";
import { readSignedToken } from "@/lib/coaching/signed-link";
import { getMonthlyPaymentLink } from "@/lib/coaching/stripe-links";
import { fill } from "@/lib/email/message";

const copy = coachCopy.decision;

export const metadata: Metadata = { title: copy.title, robots: { index: false } };

/** Opened by the buttons in Erika's email. Opening it changes and sends nothing. */
export default async function DecisionPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ answer?: string }>;
}) {
  const link = readSignedToken("decision", (await params).token);
  const inquiry = link.valid && !link.expired ? await getInquiry(link.id) : null;
  if (!inquiry) {
    return (
      <CoachPage title={copy.invalidTitle}>
        <p className="text-muted-foreground">{copy.invalid}</p>
      </CoachPage>
    );
  }
  if (!["new", "accepted", "declined"].includes(inquiry.status)) {
    return (
      <CoachPage title={copy.paidTitle}>
        <p className="text-muted-foreground">{fill(copy.paid, { name: inquiry.full_name })}</p>
      </CoachPage>
    );
  }

  const note =
    inquiry.status === "accepted"
      ? copy.acceptedBefore
      : inquiry.status === "declined"
        ? copy.declinedBefore
        : null;
  const details = [
    [copy.applicant, inquiry.full_name],
    [copy.age, inquiry.athlete_age === null ? "" : `${inquiry.athlete_age} ${copy.ageUnit}`],
    [copy.guardian, inquiry.guardian_name ?? ""],
    [copy.location, inquiry.location ?? ""],
    [copy.applied, formatDayHu(new Date(inquiry.created_at))],
  ].filter(([, value]) => value);

  return (
    <CoachPage title={copy.title}>
      <dl className="coach-details">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {note && <p className="coach-note">{note}</p>}
      <div className="mt-8">
        <DecisionForm
          token={(await params).token}
          to={recipientOf(inquiry)}
          answer={(await searchParams).answer === "decline" ? "decline" : "accept"}
          program={
            isMonthlyService(inquiry.service_interest)
              ? inquiry.service_interest
              : "performance_coaching"
          }
          payable={MONTHLY_SERVICES.filter((service) => getMonthlyPaymentLink(service) !== null)}
          deadline={formatDayAndTime(endOfEasternDay(new Date(), PLACE_KEPT_DAYS))}
        />
      </div>
    </CoachPage>
  );
}
