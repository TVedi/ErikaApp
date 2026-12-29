"use client";

import { useEffect, useRef, useState } from "react";

type CountUpQtyProps = {
  /** Final qty string, byte-identical when settled (e.g. "8x", "8×", "30+", "20"). */
  finalText: string;
  className?: string;
};

function parseQty(finalText: string): { value: number; suffix: string } | null {
  const m = finalText.match(/^(\d+)(x|×|\+)?$/);
  if (!m) return null;
  return { value: Number(m[1]), suffix: m[2] ?? "" };
}

/**
 * One-shot count-up on first IntersectionObserver reveal.
 * prefers-reduced-motion → final text immediately. Replay-safe (fires once).
 * The final text never leaves the page: while counting it is only invisible, and
 * CSS paints the running number over it from data-counting. A reader that takes
 * the text halfway (crawler, AI agent, screen reader) gets "8×", never "0×".
 */
export function CountUpQty({ finalText, className }: CountUpQtyProps) {
  const parsed = parseQty(finalText);
  const ref = useRef<HTMLSpanElement>(null);
  const startedRef = useRef(false);
  const [counting, setCounting] = useState<string | null>(null);

  useEffect(() => {
    const qty = parseQty(finalText);
    if (!qty) {
      setCounting(null);
      return;
    }

    const el = ref.current;
    if (!el || startedRef.current) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCounting(null);
      startedRef.current = true;
      return;
    }

    // Show the final value until the number is about to scroll into view.
    const prep = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || startedRef.current) return;
        prep.disconnect();
        setCounting(`0${qty.suffix}`);
      },
      { threshold: 0, rootMargin: "0px 0px 25% 0px" },
    );

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || startedRef.current) return;
        startedRef.current = true;
        obs.disconnect();

        const start = performance.now();
        // ~2s ease-out so final values settle visibly (one-shot; reduced-motion skips).
        const duration = 2000;
        const easeOut = (t: number) => 1 - (1 - t) ** 3;

        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          if (t >= 1) {
            setCounting(null);
            return;
          }
          const n = Math.round(easeOut(t) * qty.value);
          setCounting(`${n}${qty.suffix}`);
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.35, rootMargin: "0px" },
    );

    prep.observe(el);
    obs.observe(el);
    return () => {
      prep.disconnect();
      obs.disconnect();
    };
  }, [finalText]);

  if (!parsed) {
    return <span className={className}>{finalText}</span>;
  }

  return (
    <span
      ref={ref}
      className={className ? `count-up-qty ${className}` : "count-up-qty"}
      data-counting={counting ?? undefined}
      style={{
        fontVariantNumeric: "tabular-nums",
        display: "inline-block",
        minWidth: `${finalText.length}ch`,
        textAlign: "left",
      }}
    >
      <span className="count-up-qty-final">{finalText}</span>
    </span>
  );
}
