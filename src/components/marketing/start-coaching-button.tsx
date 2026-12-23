import { LinkButton } from "@/components/ui/link-button";
import { cta } from "@/content/copy";

export function StartCoachingButton({
  size = "default",
  className,
  label = cta.startCoaching,
  variant = "default",
  service,
}: {
  size?: "default" | "sm" | "lg";
  className?: string;
  /** Visible label from copy.ts — href/routing unchanged. */
  label?: string;
  /** Pass "outline" for gold-outline CTAs (avoids coral default fill). */
  variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "link";
  /** Preselects the service on /apply. */
  service?: string;
}) {
  const href = service ? `/apply?service=${service}` : "/apply";

  return (
    <LinkButton
      href={href}
      size={size}
      variant={variant}
      className={className ?? "btn-cta-primary"}
    >
      {label}
    </LinkButton>
  );
}
