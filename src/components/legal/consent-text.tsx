import { Fragment } from "react";
import Link from "next/link";

const PAGES: Record<string, string> = {
  "Terms of Service": "/terms",
  "Refund Policy": "/refund-policy",
  "Medical Disclaimer": "/medical-disclaimer",
  "Privacy Policy": "/privacy",
};

const NAMES = new RegExp(`(${Object.keys(PAGES).join("|")})`);

/**
 * The sentence next to a checkbox, with every policy it names linked. The
 * pages open in a new tab, so nothing typed into the form is lost.
 */
export function ConsentText({ children }: { children: string }) {
  return (
    <span>
      {children.split(NAMES).map((part, i) =>
        part in PAGES ? (
          <Link
            key={i}
            href={PAGES[part]}
            className="apply-inline-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {part}
          </Link>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </span>
  );
}
