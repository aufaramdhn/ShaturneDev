import { Boxes, Code2, Database, PenTool, Server, Sparkles } from "lucide-react";

import { SectionAtmosphere } from "@/components/shared/cosmic-ambience";
import { GlassPanel } from "@/components/shared/glass-panel";
import { SectionHeading } from "@/components/shared/section-heading";
import { SkillGroup } from "@/lib/landing-data";

const icons = {
  Backend: Server,
  Database,
  Design: PenTool,
  Frontend: Code2,
  Tools: Boxes,
};

type SkillsSectionProps = {
  groups: SkillGroup[];
};

function getIcon(title: string) {
  return icons[title as keyof typeof icons] ?? Sparkles;
}

export function SkillsSection({ groups }: SkillsSectionProps) {
  return (
    <section className="reveal-section relative overflow-hidden border-y border-border-glow bg-slate-950/30 px-6 py-24 md:px-16 md:py-32">
      <SectionAtmosphere variant="signal" />
      <div className="relative z-[1] mx-auto max-w-[1440px]">
        <SectionHeading
          align="center"
          index="02"
          eyebrow="Capabilities"
          title="Tech Arsenal"
          description="A collection of technologies I use to build interfaces, APIs, databases, dashboards, and modern web experiences."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => {
            const Icon = getIcon(group.title);

            return (
              <GlassPanel key={group.title} className="p-6">
                <div className="mb-6 flex items-center gap-3 border-b border-border-glow pb-4">
                  <Icon className="size-5 text-orbit-purple" />
                  <h3 className="font-display text-xl font-semibold uppercase tracking-[0.08em] text-star-white">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-label border border-slate-700/70 bg-space-black/50 px-3 py-2 text-xs uppercase tracking-[0.12em] text-muted-gray"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassPanel>
            );
          })}
        </div>
      </div>
    </section>
  );
}
