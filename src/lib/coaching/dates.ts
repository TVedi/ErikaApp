/** Dates in emails are Erika's own: Georgia, USA, on Eastern Time. */
const TIME_ZONE = "America/New_York";

export const PLACE_KEPT_DAYS = 7;

function easternParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour"),
    minute: get("minute"),
    second: get("second"),
  };
}

/** 11:59 PM in Georgia, a number of days after the given moment. */
export function endOfEasternDay(from: Date, daysLater: number): Date {
  const { year, month, day } = easternParts(from);
  const wanted = Date.UTC(year, month - 1, day + daysLater, 23, 59, 0);
  // Read the guess back in Georgia and move it by the difference.
  const seen = easternParts(new Date(wanted));
  const shift =
    wanted -
    Date.UTC(seen.year, seen.month - 1, seen.day, seen.hour, seen.minute, seen.second);
  return new Date(wanted + shift);
}

/** "January 9, 2027" */
export function formatDay(date: Date): string {
  return new Intl.DateTimeFormat("en-US", { timeZone: TIME_ZONE, dateStyle: "long" }).format(date);
}

/** "2027. január 9. 23:59", for the pages only Erika sees. */
export function formatDayAndTimeHu(date: Date): string {
  const day = new Intl.DateTimeFormat("hu-HU", { timeZone: TIME_ZONE, dateStyle: "long" });
  const time = new Intl.DateTimeFormat("hu-HU", { timeZone: TIME_ZONE, timeStyle: "short" });
  return `${day.format(date)} ${time.format(date)}`;
}

/** "2027. január 9." */
export function formatDayHu(date: Date): string {
  return new Intl.DateTimeFormat("hu-HU", { timeZone: TIME_ZONE, dateStyle: "long" }).format(date);
}

/** "January 9, 2027, 11:59 PM" */
export function formatDayAndTime(date: Date): string {
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    hour: "numeric",
    minute: "2-digit",
  })
    .format(date)
    .replace(/\u202f/g, " ");
  return `${formatDay(date)}, ${time}`;
}
