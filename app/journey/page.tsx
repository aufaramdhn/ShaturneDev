import type { Metadata } from "next";

import { PublicPageShell } from "@/components/layout/public-page-shell";
import { JourneySection } from "@/components/sections/journey-section";
import { getLandingContent } from "@/lib/landing-data";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "Journey log and development phases for ShaturneDev fullstack capabilities.",
};

export const revalidate = 60;

export default async function JourneyPage() {
  const { journeys } = await getLandingContent();

  return (
    <PublicPageShell>
      <main>
        <JourneySection journeys={journeys} />
      </main>
    </PublicPageShell>
  );
}
