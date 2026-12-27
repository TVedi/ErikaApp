"use client";

import { useState } from "react";
import { sendInvitation } from "@/app/actions/coach";
import { LetterComposer } from "@/components/coach/letter-composer";
import { Button } from "@/components/ui/button";
import { coachCopy } from "@/content/coach-copy";
import { invitedFacts, invitedOpening, subjects, type Recipient } from "@/lib/coaching/letters";

const copy = coachCopy.waitlist;

type WaitlistRowProps = {
  id: string;
  name: string;
  /** Age, parent, email. */
  details: string;
  /** "Feliratkozott: ...", "Meghívtad: ...", "Jelentkezett: ..." */
  dates: readonly string[];
  invited: boolean;
  to: Recipient;
  deadline: string;
};

export function WaitlistRow({ id, name, details, dates, invited, to, deadline }: WaitlistRowProps) {
  const [open, setOpen] = useState(false);
  return (
    <li className="coach-row">
      <div className="coach-row-head">
        <div>
          <p className="coach-row-name">{name}</p>
          <p className="coach-row-details">{details}</p>
          {dates.map((line) => (
            <p key={line} className="coach-row-details">
              {line}
            </p>
          ))}
        </div>
        {!open && (
          <Button
            type="button"
            variant={invited ? "outline" : "default"}
            className={invited ? "coach-button" : "btn-cta-primary coach-button"}
            onClick={() => setOpen(true)}
          >
            {invited ? copy.inviteAgain : copy.invite}
          </Button>
        )}
      </div>
      {open && (
        <div className="mt-5">
          <LetterComposer
            to={to}
            subject={subjects.invited(to)}
            text={invitedOpening(to)}
            facts={invitedFacts(to, { applyUrl: "#", deadline })}
            sendLabel={copy.send}
            sendingLabel={copy.sending}
            onSend={(text) => sendInvitation(id, text)}
          >
            <Button
              type="button"
              variant="outline"
              className="coach-button"
              onClick={() => setOpen(false)}
            >
              {copy.cancel}
            </Button>
          </LetterComposer>
        </div>
      )}
    </li>
  );
}
