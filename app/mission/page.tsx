import type { Metadata } from "next";

import { PublicPageShell } from "@/components/layout/public-page-shell";
import { MissionSection } from "@/components/sections/mission-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { getLandingContent } from "@/lib/landing-data";

export const metadata: Metadata = {
  title: "Mission",
  description:
    "Mission profile, technical capabilities, and fullstack focus behind ShaturneDev.",
};

export const revalidate = 60;

export default async function MissionPage() {
  const { skillGroups } = await getLandingContent();

  return (
    <PublicPageShell>
      <main>
        <MissionSection />
        <SkillsSection groups={skillGroups} />
      </main>
    </PublicPageShell>
  );
}
