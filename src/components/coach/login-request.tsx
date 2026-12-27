"use client";

import { useState } from "react";
import { requestCoachLogin } from "@/app/actions/coach";
import { Button } from "@/components/ui/button";
import { coachCopy } from "@/content/coach-copy";

const copy = coachCopy.waitlist;

export function LoginRequest({ expired }: { expired: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function request() {
    setState("sending");
    try {
      setState((await requestCoachLogin()).sent ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <p className="coach-done" role="status">
        {copy.loginSent}
      </p>
    );
  }
  return (
    <>
      {expired && <p className="coach-note">{copy.loginExpired}</p>}
      <div className={expired ? "mt-6 space-y-4" : "space-y-4"}>
        <p className="text-muted-foreground">{copy.loginIntro}</p>
        <Button
          type="button"
          className="btn-cta-primary coach-button"
          disabled={state === "sending"}
          onClick={request}
        >
          {copy.loginButton}
        </Button>
        {state === "error" && (
          <p className="apply-error" role="alert">
            {copy.loginError}
          </p>
        )}
      </div>
    </>
  );
}
