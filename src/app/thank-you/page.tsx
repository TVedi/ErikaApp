import { PublicLayout } from "@/components/layout/public-layout";
import { LinkButton } from "@/components/ui/link-button";
import { thankYou } from "@/content/copy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thank you",
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ for?: string | string[] }>;
}) {
  const copy = (await searchParams).for === "speaking" ? thankYou.speaking : thankYou;
  return (
    <PublicLayout>
      <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <h1 className="text-3xl font-bold text-foreground">{copy.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{copy.body}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <LinkButton href="/" className="btn-cta-primary">
            Back to homepage
          </LinkButton>
          <LinkButton href="/about" variant="outline" className="border-foreground/25 text-foreground">
            About Erika
          </LinkButton>
          <LinkButton href="/camps" variant="outline" className="border-foreground/25 text-foreground">
            View Camps
          </LinkButton>
        </div>
      </div>
    </PublicLayout>
  );
}
