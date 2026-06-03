import { CheckCircle2 } from "lucide-react";

import { SectionAtmosphere } from "@/components/shared/cosmic-ambience";
import { GlassPanel } from "@/components/shared/glass-panel";
import { SectionHeading } from "@/components/shared/section-heading";

const points = ["Scalable architecture", "Clean code", "Immersive UI"];

export function MissionSection() {
  return (
    <section id="mission" className="reveal-section relative overflow-hidden px-6 py-24 md:px-16 md:py-32">
      <SectionAtmosphere variant="constellation" />
      <div className="relative z-[1] mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <SectionHeading
          index="01"
          eyebrow="Overview"
          title="Mission Profile"
        />
        <GlassPanel className="relative p-6 md:p-9">
          <div className="absolute left-0 top-0 size-4 border-l border-t border-saturn-cyan" />
          <div className="absolute bottom-0 right-0 size-4 border-b border-r border-saturn-cyan" />
          <div className="space-y-5 text-base leading-8 text-muted-gray">
            <p>
              I am a software engineering enthusiast who loves exploring new
              technologies and building digital products. Through ShaturneDev, I
              document my journey, projects, skills, and experiments in web
              development.
            </p>
            <p>
              My focus is creating fullstack applications that are not only
              functional, but also clean, scalable, and enjoyable to use.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {points.map((point) => (
              <div
                key={point}
                className="font-label flex items-center gap-2 border border-border-glow bg-slate-950/45 px-3 py-2 text-xs uppercase tracking-[0.15em] text-star-white"
              >
                <CheckCircle2 className="size-4 text-saturn-cyan" />
                {point}
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </section>
  );
}
