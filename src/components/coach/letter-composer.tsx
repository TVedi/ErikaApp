"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { coachCopy } from "@/content/coach-copy";
import { emails } from "@/content/copy";
import type { Recipient } from "@/lib/coaching/letters";
import type { Block } from "@/lib/email/message";

const copy = coachCopy.letter;

function FixedBlock({ block }: { block: Block }) {
  if (typeof block === "string") return <p>{block}</p>;
  if ("list" in block) {
    return (
      <ul>
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <p>
      <span className="coach-letter-button">{block.button.label}</span>
    </p>
  );
}

/** Height for browsers that cannot fit the box to its text by themselves. */
function linesOf(text: string): number {
  return text.split("\n").reduce((sum, line) => sum + Math.max(1, Math.ceil(line.length / 60)), 1);
}

type LetterComposerProps = {
  to: Recipient;
  subject: string;
  /** Prefilled words Erika can rewrite. */
  text: string;
  /** Under them, always sent as they are. */
  facts?: readonly Block[];
  sendLabel: string;
  sendingLabel: string;
  disabled?: boolean;
  /** Returns the sentence to show once the letter is on its way. */
  onSend: (text: string) => Promise<{ error: string } | { done: string }>;
  children?: React.ReactNode;
};

/** The letter as it will arrive. Nothing leaves before the button is pressed. */
export function LetterComposer({
  to,
  subject,
  text: initialText,
  facts = [],
  sendLabel,
  sendingLabel,
  disabled,
  onSend,
  children,
}: LetterComposerProps) {
  const [text, setText] = useState(initialText);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function send() {
    if (!text.trim()) {
      setError(copy.empty);
      return;
    }
    setSending(true);
    setError(null);
    try {
      const result = await onSend(text);
      if ("done" in result) setDone(result.done);
      else setError(result.error);
    } catch {
      setError(copy.error);
    }
    setSending(false);
  }

  if (done) {
    return (
      <p className="coach-done" role="status">
        {done}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="coach-letter" lang="en">
        <p className="coach-letter-meta" lang="hu">
          {copy.to}: <strong>{to.to}</strong>
          {to.cc && (
            <>
              <br />
              {copy.cc}: <strong>{to.cc}</strong>
            </>
          )}
          <br />
          {copy.subject}: <strong>{subject}</strong>
        </p>
        <label className="coach-letter-label" lang="hu">
          {copy.edit}
          <textarea
            className="coach-letter-text"
            lang="en"
            value={text}
            rows={linesOf(text)}
            maxLength={5000}
            onChange={(e) => setText(e.currentTarget.value)}
          />
        </label>
        {facts.length > 0 && (
          <>
            <p className="coach-letter-label" lang="hu">{copy.fixed}</p>
            {facts.map((block, i) => (
              <FixedBlock key={i} block={block} />
            ))}
          </>
        )}
        <p>
          {emails.signature.name}
          <br />
          {emails.signature.title}
          <br />
          {emails.signature.location}
        </p>
      </div>
      {error && (
        <p className="apply-error" role="alert">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          className="btn-cta-primary coach-button"
          disabled={sending || disabled}
          onClick={send}
        >
          {sending ? sendingLabel : sendLabel}
        </Button>
        {children}
      </div>
      <p className="text-sm text-muted-foreground">{copy.copyNote}</p>
    </div>
  );
}
