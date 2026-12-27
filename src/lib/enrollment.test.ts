import { afterEach, describe, expect, it, vi } from "vitest";
import {
  areApplicationsOpen,
  isCampListOpen,
  isCoachingOpen,
  isCourseListOpen,
  isWaitlistOpen,
  openWaitlistInterests,
} from "@/lib/enrollment";

afterEach(() => vi.unstubAllEnvs());

describe("enrollment switches", () => {
  it("keeps applications open when nothing is set, so the waitlist is closed", () => {
    vi.stubEnv("APPLICATIONS_OPEN", undefined);
    vi.stubEnv("COACHING_OPEN", undefined);
    expect(areApplicationsOpen()).toBe(true);
    expect(isCoachingOpen()).toBe(true);
    expect(isWaitlistOpen()).toBe(false);
  });

  it("closes only on the value false, ignoring case and spaces", () => {
    vi.stubEnv("COACHING_OPEN", " FALSE ");
    expect(isCoachingOpen()).toBe(false);
    vi.stubEnv("COACHING_OPEN", "true");
    expect(isCoachingOpen()).toBe(true);
    vi.stubEnv("COACHING_OPEN", "no");
    expect(isCoachingOpen()).toBe(true);
  });

  it("opens the waitlist when the monthly programs close, and keeps the rest open", () => {
    vi.stubEnv("COACHING_OPEN", "false");
    expect(areApplicationsOpen()).toBe(true);
    expect(isWaitlistOpen()).toBe(true);
    vi.stubEnv("COACHING_OPEN", "true");
    expect(isWaitlistOpen()).toBe(false);
  });

  it("closes the monthly programs together with every application", () => {
    vi.stubEnv("COACHING_OPEN", "true");
    vi.stubEnv("APPLICATIONS_OPEN", "false");
    expect(isCoachingOpen()).toBe(false);
    expect(isWaitlistOpen()).toBe(true);
  });

  it("leaves the course and camp lists on their own switches", () => {
    vi.stubEnv("COURSE_LIST_OPEN", undefined);
    vi.stubEnv("CAMP_LIST_OPEN", undefined);
    expect(isCourseListOpen()).toBe(true);
    expect(isCampListOpen()).toBe(true);
    vi.stubEnv("COACHING_OPEN", "false");
    vi.stubEnv("CAMP_LIST_OPEN", "FALSE");
    expect(openWaitlistInterests()).toEqual({
      coaching: true,
      video_course: true,
      camp: false,
    });
  });
});
