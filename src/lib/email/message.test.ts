import { describe, expect, it } from "vitest";
import { fill, firstName } from "@/lib/email/message";

describe("names in greetings", () => {
  it("uses the first name", () => {
    expect(firstName("Anna Kovacs")).toBe("Anna");
    expect(firstName(" Dr. John  Smith ", "Atlanta, USA")).toBe("John");
  });

  it("keeps the whole name when the first word may not be the first name", () => {
    expect(firstName("Anna")).toBe("Anna");
    expect(firstName("J. Smith")).toBe("J. Smith");
    expect(firstName("Kovács Anna", "Budapest, Hungary")).toBe("Kovács Anna");
    expect(firstName("")).toBe("");
  });

  it("fills only what it knows", () => {
    expect(fill("Hi {name}, {other}", { name: "Anna" })).toBe("Hi Anna, {other}");
  });
});
