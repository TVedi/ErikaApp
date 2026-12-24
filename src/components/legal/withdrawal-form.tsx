"use client";

import { useEffect, useRef, useState } from "react";
import { submitWithdrawal } from "@/app/actions/withdraw";
import { TurnstileWidget } from "@/components/apply/turnstile-widget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { withdrawal } from "@/content/copy";

const f = withdrawal.fields;
const EMPTY = {
  full_name: "",
  email: "",
  service: "",
  payment_date: "",
  payment_reference: "",
  website: "",
};
type Step = "form" | "review" | "done";

function FieldLabel({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Label htmlFor={htmlFor} className="apply-label">
      {children}
      {required && <span className="apply-required" aria-hidden="true">*</span>}
    </Label>
  );
}

/**
 * EU withdrawal notice: the details, then a separate confirmation step, then
 * the time it arrived. EU law sets these steps and the "Confirm withdrawal"
 * wording, and allows no further questions, such as a reason.
 */
export function WithdrawalForm({ turnstileSiteKey }: { turnstileSiteKey?: string }) {
  const [step, setStep] = useState<Step>("form");
  const [values, setValues] = useState(EMPTY);
  const [receivedAt, setReceivedAt] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Each new step starts at its heading, for screen readers and on phones.
  useEffect(() => {
    if (step !== "form") headingRef.current?.focus();
  }, [step]);

  function update(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.currentTarget;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function confirm() {
    setLoading(true);
    setError(null);
    try {
      const result = await submitWithdrawal({ ...values, turnstile_token: turnstileToken });
      if ("receivedAt" in result) {
        setReceivedAt(result.receivedAt);
        setStep("done");
      } else {
        setError(result.error);
      }
    } catch {
      setError(withdrawal.error);
    }
    setLoading(false);
  }

  if (step === "done") {
    return (
      <div>
        <h2 ref={headingRef} tabIndex={-1} className="apply-section-title outline-none">
          {withdrawal.done.title}
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          {withdrawal.done.body
            .replace("{time}", receivedAt)
            .replace("{email}", values.email.trim())}
        </p>
      </div>
    );
  }

  const service = withdrawal.serviceOptions.find((option) => option.value === values.service);
  const summary = [
    [f.service, service?.label],
    [f.fullName, values.full_name],
    [f.email, values.email],
    [f.paymentDate.replace(" (optional)", ""), values.payment_date],
    [f.paymentReference.replace(" (optional)", ""), values.payment_reference],
  ].filter(([, value]) => value);

  return (
    <div className="apply-form">
      {step === "form" ? (
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            setStep("review");
          }}
        >
          <div className="space-y-2">
            <FieldLabel htmlFor="full_name" required>{f.fullName}</FieldLabel>
            <Input id="full_name" name="full_name" required maxLength={120} autoComplete="name" value={values.full_name} onChange={update} className="apply-field" />
          </div>
          <div className="space-y-2">
            <FieldLabel htmlFor="email" required>{f.email}</FieldLabel>
            <Input id="email" name="email" type="email" required maxLength={254} autoComplete="email" value={values.email} onChange={update} className="apply-field" />
          </div>
          <div className="space-y-2">
            <FieldLabel htmlFor="service" required>{f.service}</FieldLabel>
            <select id="service" name="service" required value={values.service} onChange={update} className="apply-select">
              <option value="">Select an option</option>
              {withdrawal.serviceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <FieldLabel htmlFor="payment_date">{f.paymentDate}</FieldLabel>
            <Input
              id="payment_date"
              name="payment_date"
              type="date"
              value={values.payment_date}
              onChange={update}
              // Today in the visitor's own time zone, set in the browser only.
              onFocus={(e) => {
                e.currentTarget.max = new Date().toLocaleDateString("en-CA");
              }}
              className="apply-field"
            />
          </div>
          <div className="space-y-2">
            <FieldLabel htmlFor="payment_reference">{f.paymentReference}</FieldLabel>
            <Input
              id="payment_reference"
              name="payment_reference"
              maxLength={100}
              autoComplete="off"
              aria-describedby="payment_reference-hint"
              value={values.payment_reference}
              onChange={update}
              className="apply-field"
            />
            <p id="payment_reference-hint" className="text-sm text-muted-foreground">
              {withdrawal.referenceHint}
            </p>
          </div>
          {/* Honeypot for bots, never shown to a person. */}
          <div hidden>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={values.website} onChange={update} />
          </div>
          <Button type="submit" className="w-full btn-cta-primary apply-submit">
            {withdrawal.next}
          </Button>
        </form>
      ) : (
        <div className="space-y-6">
          <h2 ref={headingRef} tabIndex={-1} className="apply-section-title outline-none">
            {withdrawal.review.title}
          </h2>
          <p className="leading-relaxed text-foreground">{withdrawal.review.statement}</p>
          <dl className="space-y-3">
            {summary.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="break-words text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
          <div role="alert" aria-live="assertive">
            {error && <p className="apply-error">{error}</p>}
          </div>
          <Button type="button" disabled={loading} onClick={confirm} className="w-full btn-cta-primary apply-submit">
            {loading ? withdrawal.review.confirming : withdrawal.review.confirm}
          </Button>
          <button type="button" disabled={loading} onClick={() => setStep("form")} className="apply-inline-link">
            {withdrawal.review.back}
          </button>
        </div>
      )}

      {/* Stays mounted through both steps, so the check is ready by the confirmation. */}
      {turnstileSiteKey && (
        <TurnstileWidget siteKey={turnstileSiteKey} onToken={setTurnstileToken} />
      )}
    </div>
  );
}
