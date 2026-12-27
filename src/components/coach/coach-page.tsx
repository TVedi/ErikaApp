import { PublicLayout } from "@/components/layout/public-layout";

/** The frame of Erika's own pages. apply-page brings the form styles. */
export function CoachPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <PublicLayout>
      <div className="apply-page" lang="hu">
        <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
          <h1 className="text-3xl font-bold text-foreground">{title}</h1>
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </PublicLayout>
  );
}
