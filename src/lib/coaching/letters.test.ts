import { describe, expect, it } from "vitest";
import {
  acceptedFacts,
  acceptedOpening,
  canceledMessage,
  composedMessage,
  declinedText,
  invitedFacts,
  invitedOpening,
  recipientOf,
  reviewPaidMessage,
  welcomeMessage,
} from "@/lib/coaching/letters";
import type { Message } from "@/lib/email/message";

const adult = recipientOf({
  full_name: "Anna Kovacs",
  athlete_age: 30,
  email: "anna@example.com",
  guardian_name: null,
  guardian_email: null,
});
const minor = recipientOf({
  full_name: "Ben Smith",
  athlete_age: 15,
  email: "ben@example.com",
  guardian_name: "Carol Smith",
  guardian_email: "carol@example.com",
});

const facts = { startUrl: "https://example.com/start", deadline: "January 9, 2027, 11:59 PM" };
const everyLetter = (to: typeof adult): Message[] => [
  composedMessage(
    acceptedOpening(to, "performance_coaching"),
    acceptedFacts(to, "performance_coaching", facts)
  ),
  composedMessage(declinedText(to)),
  composedMessage(
    invitedOpening(to),
    invitedFacts(to, { applyUrl: "https://example.com/invite", deadline: facts.deadline })
  ),
  reviewPaidMessage(to),
  welcomeMessage(to, "high_performance_coaching", "https://billing.stripe.com/p/login/x"),
  canceledMessage(to, "Performance Coaching", "February 2, 2027"),
];

describe("coaching letters", () => {
  it("go to the athlete, or to the parent with a copy to the athlete", () => {
    expect(adult).toEqual({
      minor: false,
      to: "anna@example.com",
      name: "Anna",
      athlete: "Anna",
      athleteFull: "Anna Kovacs",
    });
    expect(minor).toMatchObject({
      minor: true,
      to: "carol@example.com",
      cc: "ben@example.com",
      name: "Carol",
    });
  });

  it("leave no {brace} unfilled", () => {
    for (const message of [...everyLetter(adult), ...everyLetter(minor)]) {
      expect(JSON.stringify(message)).not.toMatch(/\{\w+\}/);
    }
  });

  it("greet the parent and name the athlete when under 18", () => {
    for (const message of everyLetter(minor)) {
      expect(message.greeting).toContain("Carol");
      expect(JSON.stringify(message.paragraphs)).toContain("Ben");
    }
  });

  it("leave out the Stripe page while its address is not set", () => {
    const text = JSON.stringify(welcomeMessage(adult, "performance_coaching", null));
    expect(text).not.toContain("cancel here");
    expect(text).toContain("$425 is charged");
  });

  it("send a rewritten opening before the fixed part", () => {
    const message = composedMessage(
      "Hi Anna,\n\nI liked your answers.\n\n\nLet us begin.",
      acceptedFacts(adult, "performance_coaching", facts)
    );
    expect(message.greeting).toBe("Hi Anna,");
    expect(message.paragraphs.slice(0, 2)).toEqual(["I liked your answers.", "Let us begin."]);
    expect(message.paragraphs).toContainEqual({
      button: { label: "Subscribe", href: facts.startUrl },
    });
  });
});
