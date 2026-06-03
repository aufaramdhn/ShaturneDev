import { Code2, Database, Rocket, ShieldCheck } from "lucide-react";

import { SectionAtmosphere } from "@/components/shared/cosmic-ambience";
import { GlassPanel } from "@/components/shared/glass-panel";
import { SectionHeading } from "@/components/shared/section-heading";
import { LandingJourney } from "@/lib/landing-data";

const icons = {
  code: Code2,
  database: Database,
  rocket: Rocket,
  "shield-check": ShieldCheck,
};

type JourneySectionProps = {
  journeys: LandingJourney[];
};

function getIcon(icon?: string | null) {
  return icons[icon as keyof typeof icons] ?? ShieldCheck;
}

export function JourneySection({ journeys }: JourneySectionProps) {
  return (
    <section id="journey" className="reveal-section relative overflow-hidden px-6 py-24 md:px-16 md:py-32">
      <SectionAtmosphere variant="signal" />
      <div className="relative z-[1] mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <SectionHeading
          index="05"
          eyebrow="Experience"
          title="Journey Log"
          description="A concise log of the capabilities and product stages I keep sharpening while building modern web experiences."
        />
        <div className="relative">
          <div className="journey-route absolute bottom-8 left-5 top-8 hidden w-px md:block" />
          <div className="space-y-4">
            {journeys.map((journey) => {
              const Icon = getIcon(journey.icon);

              return (
                <GlassPanel
                  key={journey.title}
                  className="journey-panel relative grid gap-4 p-5 md:grid-cols-[auto_1fr] md:p-6"
                >
                  <div className="flex items-center gap-4 md:flex-col">
                    <div className="journey-node relative z-10 flex size-10 items-center justify-center border border-saturn-cyan/50 bg-space-black text-saturn-cyan shadow-[0_0_28px_rgba(34,211,238,0.18)]">
                      <Icon className="size-5" />
                    </div>
                    <span className="font-label text-xs font-bold uppercase tracking-[0.18em] text-muted-gray md:[writing-mode:vertical-rl]">
                      {journey.period}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold uppercase tracking-[0.08em] text-star-white">
                      {journey.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted-gray md:text-base">
                      {journey.description}
                    </p>
                  </div>
                </GlassPanel>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
