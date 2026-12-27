import { redirect } from "next/navigation";
import { isLoginToken, startCoachSession } from "@/lib/coaching/coach-session";

/** Erika's sign-in link from her inbox. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ token: string }> }
): Promise<never> {
  if (!isLoginToken((await params).token)) redirect("/coach/waitlist?link=expired");
  await startCoachSession();
  redirect("/coach/waitlist");
}
