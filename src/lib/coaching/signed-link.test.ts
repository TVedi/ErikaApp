import { beforeEach, describe, expect, it, vi } from "vitest";
import { createSignedToken, readSignedToken } from "@/lib/coaching/signed-link";

const ID = "3f0c8a52-6f1e-4a55-9a5e-0d6f1f9f2b11";
const now = new Date("2027-01-02T15:00:00Z");
const later = new Date("2027-01-10T04:59:00Z");

describe("signed links", () => {
  beforeEach(() => {
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test-key");
  });

  it("gives back the id until the time is over", () => {
    const token = createSignedToken("start", ID, later);
    expect(readSignedToken("start", token, now)).toEqual({
      valid: true,
      expired: false,
      id: ID,
      expiresAt: later,
    });
    expect(readSignedToken("start", token, later)).toMatchObject({ valid: true, expired: true });
  });

  it("refuses a link made for something else", () => {
    const token = createSignedToken("start", ID, later);
    expect(readSignedToken("decision", token, now)).toEqual({ valid: false });
  });

  it("refuses a changed id, time or signature, and nonsense", () => {
    const [id, expires, signature] = createSignedToken("start", ID, later).split(".");
    for (const token of [
      `${id.replace("3", "4")}.${expires}.${signature}`,
      `${id}.zzzzzz.${signature}`,
      `${id}.${expires}.${signature.slice(0, -2)}AA`,
      `${id}.${expires}`,
      "",
      "a.b.c",
    ]) {
      expect(readSignedToken("start", token, now)).toEqual({ valid: false });
    }
  });

  it("refuses links signed with another key", () => {
    const token = createSignedToken("start", ID, later);
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "other-key");
    expect(readSignedToken("start", token, now)).toEqual({ valid: false });
  });
});
