import { readSignedToken } from "@/lib/coaching/signed-link";
import { createAdminClient } from "@/lib/supabase/admin";

const COLUMNS =
  "id, full_name, email, athlete_age, guardian_name, guardian_email, created_at, invited_at, applied_at";

/** One person on the coaching waitlist. */
export type WaitlistEntry = {
  id: string;
  full_name: string | null;
  email: string;
  athlete_age: number | null;
  guardian_name: string | null;
  guardian_email: string | null;
  created_at: string;
  invited_at: string | null;
  /** When the application arrived through the invitation. */
  applied_at: string | null;
};

function fail(what: string, error: { code?: string; message?: string }): never {
  throw new Error(`${what}: ${error.code ?? ""} ${error.message ?? ""}`.trim());
}

/** Everyone waiting for a coaching place, in the order they joined. */
export async function getCoachingWaitlist(): Promise<WaitlistEntry[]> {
  const { data, error } = await createAdminClient()
    .from("waitlist")
    .select(COLUMNS)
    .eq("interest", "coaching")
    .order("created_at", { ascending: true });
  if (error) fail("waitlist read", error);
  return (data ?? []) as WaitlistEntry[];
}

export async function getWaitlistEntry(id: string): Promise<WaitlistEntry | null> {
  const { data, error } = await createAdminClient()
    .from("waitlist")
    .select(COLUMNS)
    .eq("id", id)
    .eq("interest", "coaching")
    .maybeSingle();
  if (error) fail("waitlist lookup", error);
  return data as WaitlistEntry | null;
}

export async function stampWaitlistEntry(
  id: string,
  stamp: Partial<Pick<WaitlistEntry, "invited_at" | "applied_at">>
): Promise<void> {
  const { error } = await createAdminClient().from("waitlist").update(stamp).eq("id", id);
  if (error) fail("waitlist update", error);
}

/** The waitlist id in a personal application link, or null once it is over. */
export function readInvite(token: unknown): string | null {
  if (typeof token !== "string" || token === "") return null;
  const link = readSignedToken("invite", token);
  return link.valid && !link.expired ? link.id : null;
}
