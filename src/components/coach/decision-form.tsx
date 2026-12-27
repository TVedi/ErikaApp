"use client";

import { useState } from "react";
import { sendDecision } from "@/app/actions/decision";
import { LetterComposer } from "@/components/coach/letter-composer";
import { coachCopy } from "@/content/coach-copy";
import {
  acceptedFacts,
  acceptedOpening,
  declinedText,
  programName,
  subjects,
  type Recipient,
} from "@/lib/coaching/letters";
import { MONTHLY_SERVICES, type MonthlyService } from "@/lib/coaching/monthly-services";

const copy = coachCopy.decision;
export type Answer = "accept" | "decline";

type DecisionFormProps = {
  token: string;
  to: Recipient;
  answer: Answer;
  program: MonthlyService;
  /** The programs whose payment page is set up. */
  payable: readonly MonthlyService[];
  /** The last moment the place is kept, if the letter goes out now. */
  deadline: string;
};

export function DecisionForm(props: DecisionFormProps) {
  const { token, to, payable, deadline } = props;
  const [answer, setAnswer] = useState<Answer>(props.answer);
  const [program, setProgram] = useState<MonthlyService>(props.program);
  const accepting = answer === "accept";
  const canPay = payable.includes(program);

  return (
    <div className="space-y-6">
      <div className="coach-choice" role="group" aria-label={copy.title}>
        {(["accept", "decline"] as const).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={answer === value}
            onClick={() => setAnswer(value)}
          >
            {copy[value]}
          </button>
        ))}
      </div>

      {accepting && (
        <fieldset className="coach-program">
          <legend>{copy.program}</legend>
          {MONTHLY_SERVICES.map((value) => (
            <label key={value}>
              <input
                type="radio"
                name="program"
                value={value}
                checked={program === value}
                onChange={() => setProgram(value)}
              />
              {programName(value)}
            </label>
          ))}
        </fieldset>
      )}

      {accepting && !canPay && (
        <p className="apply-error" role="alert">
          {copy.noPaymentLink}
        </p>
      )}

      <LetterComposer
        // A new choice brings its own letter.
        key={accepting ? program : "decline"}
        to={to}
        subject={accepting ? subjects.accepted(to, program) : subjects.declined(to)}
        text={accepting ? acceptedOpening(to, program) : declinedText(to)}
        facts={accepting ? acceptedFacts(to, program, { startUrl: "#", deadline }) : []}
        sendLabel={copy.send}
        sendingLabel={copy.sending}
        disabled={accepting && !canPay}
        onSend={(text) => sendDecision(token, { answer, program, text })}
      />
    </div>
  );
}
