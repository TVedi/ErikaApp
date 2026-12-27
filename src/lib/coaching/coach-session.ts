import "server-only";
import { cookies } from "next/headers";
import { createSignedToken, readSignedToken } from "@/lib/coaching/signed-link";

/**
 * Erika's sign-in for the waitlist page. There is no password: the link goes
 * to her own inbox (NOTIFY_EMAIL) and nowhere else.
 */
const COOKIE = "mp_coach";
const COACH = "erika";
const LOGIN_MINUTES = 30;
const SESSION_DAYS = 30;

const inSeconds = (seconds: number) => new Date(Date.now() + seconds * 1000);

export function createLoginToken(): string {
  return createSignedToken("login", COACH, inSeconds(LOGIN_MINUTES * 60));
}

export function isLoginToken(token: string): boolean {
  const link = readSignedToken("login", token);
  return link.valid && !link.expired;
}

export async function startCoachSession(): Promise<void> {
  const maxAge = SESSION_DAYS * 24 * 60 * 60;
  (await cookies()).set(COOKIE, createSignedToken("session", COACH, inSeconds(maxAge)), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/coach",
    maxAge,
  });
}

export async function isCoachSignedIn(): Promise<boolean> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;
  const link = readSignedToken("session", token);
  return link.valid && !link.expired;
}
