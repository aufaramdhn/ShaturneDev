import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { JourneySection } from "@/components/sections/journey-section";
import { MissionSection } from "@/components/sections/mission-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ServicesSection } from "@/components/sections/services-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { getLandingContent } from "@/lib/landing-data";

export const revalidate = 60;

export default async function Home() {
  const content = await getLandingContent();

  return (
    <div className="min-h-screen overflow-hidden bg-space-black text-star-white">
      <SiteNav />
      <main>
        <HeroSection />
        <MissionSection />
        <SkillsSection groups={content.skillGroups} />
        <ProjectsSection projects={content.projects} />
        <ServicesSection services={content.services} />
        <JourneySection journeys={content.journeys} />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
