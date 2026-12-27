import { PublicLayout } from "@/components/layout/public-layout";
import { apply } from "@/content/copy";

const { links } = apply;

/** A page for a personal link that cannot be used any more. */
export function LinkNotice({ kind }: { kind: Exclude<keyof typeof links, "email"> }) {
  const { title, body } = links[kind];
  return (
    <PublicLayout>
      <div className="apply-page">
        <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <h1 className="text-3xl font-bold text-foreground">{title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{body}</p>
          <p className="mt-6">
            <a href={`mailto:${links.email}`} className="apply-inline-link">
              {links.email}
            </a>
          </p>
        </div>
      </div>
    </PublicLayout>
  );
}
