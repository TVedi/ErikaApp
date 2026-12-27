import type { WaitlistInterest } from "@/lib/waitlist-interests";

/**
 * Enrollment switches, read from the server environment at build time.
 * To close one, set it to "false" in Vercel and redeploy. Any other value, or
 * no value at all, keeps it open.
 *   COACHING_OPEN      the two monthly programs. The coaching waitlist follows
 *                      by itself: closed while they are open, open once they
 *                      are full. The Technique Review stays bookable.
 *   APPLICATIONS_OPEN  every application, the Technique Review included
 *   COURSE_LIST_OPEN   video course list
 *   CAMP_LIST_OPEN     training camp list
 */
function isOpen(value: string | undefined): boolean {
  return value?.trim().toLowerCase() !== "false";
}

export function areApplicationsOpen(): boolean {
  return isOpen(process.env.APPLICATIONS_OPEN);
}

/** Performance Coaching and High Performance Coaching take new athletes. */
export function isCoachingOpen(): boolean {
  return areApplicationsOpen() && isOpen(process.env.COACHING_OPEN);
}

/** The coaching waitlist is there exactly while no place is open. */
export function isWaitlistOpen(): boolean {
  return !isCoachingOpen();
}

export function isCourseListOpen(): boolean {
  return isOpen(process.env.COURSE_LIST_OPEN);
}

export function isCampListOpen(): boolean {
  return isOpen(process.env.CAMP_LIST_OPEN);
}

/** Which "Stay connected" lists take sign-ups right now. */
export function openWaitlistInterests(): Record<WaitlistInterest, boolean> {
  return {
    coaching: isWaitlistOpen(),
    video_course: isCourseListOpen(),
    camp: isCampListOpen(),
  };
}
