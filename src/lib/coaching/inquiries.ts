import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Where an application stands, in coaching_inquiries.status:
 *   new       just arrived
 *   accepted  Erika offered a place, the payment button works
 *   declined  Erika said no
 *   paid      the payment arrived
 *   canceled  a monthly subscription was canceled, it runs to the end of the month
 */
export type InquiryStatus = "new" | "accepted" | "declined" | "paid" | "canceled";

const COLUMNS =
  "id, full_name, email, guardian_name, guardian_email, athlete_age, location, service_interest, status, created_at";

export type Inquiry = {
  id: string;
  full_name: string;
  email: string;
  guardian_name: string | null;
  guardian_email: string | null;
  athlete_age: number | null;
  location: string | null;
  service_interest: string | null;
  status: string;
  created_at: string;
};

function fail(what: string, error: { code?: string; message?: string }): never {
  throw new Error(`${what}: ${error.code ?? ""} ${error.message ?? ""}`.trim());
}

export async function getInquiry(id: string): Promise<Inquiry | null> {
  const { data, error } = await createAdminClient()
    .from("coaching_inquiries")
    .select(COLUMNS)
    .eq("id", id)
    .maybeSingle();
  if (error) fail("inquiry lookup", error);
  return data as Inquiry | null;
}

export async function getInquiryByCustomer(customerId: string): Promise<Inquiry | null> {
  const { data, error } = await createAdminClient()
    .from("coaching_inquiries")
    .select(COLUMNS)
    .eq("stripe_customer_id", customerId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) fail("inquiry lookup by customer", error);
  return data as Inquiry | null;
}

/**
 * Moves an application on, but only from one of the given places. Returns
 * false when it was no longer there: a second click, or a repeated message
 * from Stripe, then does nothing.
 */
export async function moveInquiry(
  id: string,
  from: readonly string[],
  to: InquiryStatus,
  extra: { service_interest?: string; stripe_customer_id?: string } = {}
): Promise<boolean> {
  const { data, error } = await createAdminClient()
    .from("coaching_inquiries")
    .update({ status: to, ...extra })
    .eq("id", id)
    .in("status", from)
    .select("id");
  if (error) fail("inquiry update", error);
  return (data ?? []).length > 0;
}
