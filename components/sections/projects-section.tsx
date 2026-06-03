import { ArrowUpRight, Code2 } from "lucide-react";

import { ProjectSignalPreview, SectionAtmosphere } from "@/components/shared/cosmic-ambience";
import { GlassPanel } from "@/components/shared/glass-panel";
import { HudButton } from "@/components/shared/hud-button";
import { SectionHeading } from "@/components/shared/section-heading";
import { LandingProject } from "@/lib/landing-data";

type ProjectsSectionProps = {
  projects: LandingProject[];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="reveal-section relative overflow-hidden px-6 py-24 md:px-16 md:py-32">
      <SectionAtmosphere variant="signal" />
      <div className="relative z-[1] mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Deployments"
            title="Orbit Projects"
            description="Selected projects that represent my learning journey, technical growth, and exploration in software development."
          />
          <div className="flex flex-wrap gap-3 md:mb-1">
            <HudButton href="/contact">
              Request Project
              <ArrowUpRight className="size-4" />
            </HudButton>
            <HudButton href="/projects">
              View Archives
              <ArrowUpRight className="size-4" />
            </HudButton>
          </div>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <GlassPanel
              key={project.title}
              className="group overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-saturn-cyan hover:shadow-[0_0_40px_rgba(34,211,238,0.18)]"
            >
              <div className="relative h-52 overflow-hidden border-b border-border-glow bg-slate-950">
                <ProjectSignalPreview index={index} />
                <div className="absolute left-6 top-5">
                  <span className="font-label border border-orbit-purple/70 bg-space-black/70 px-2 py-1 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-violet-200">
                    {project.featured ? "Featured" : project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <p className="font-label mb-2 text-xs font-bold uppercase tracking-[0.18em] text-saturn-cyan">
                  {project.category}
                </p>
                <h3 className="font-display text-2xl font-semibold uppercase tracking-[0.04em] text-star-white transition group-hover:text-saturn-cyan">
                  {project.title}
                </h3>
                <p className="mt-4 min-h-20 text-sm leading-7 text-muted-gray">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="font-label border border-slate-700/70 bg-space-black/50 px-2 py-1 text-[0.65rem] uppercase tracking-[0.12em] text-muted-gray"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex gap-4 border-t border-border-glow pt-4">
                  <a
                    href={project.demoUrl ?? "/contact"}
                    className="font-label inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-saturn-cyan transition hover:text-cyan-100"
                  >
                    <ArrowUpRight className="size-4" />
                    Live Demo
                  </a>
                  <a
                    href={project.repoUrl ?? "/contact"}
                    className="font-label inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-muted-gray transition hover:text-star-white"
                  >
                    <Code2 className="size-4" />
                    Source
                  </a>
                </div>
              </div>
            </GlassPanel>
          ))}
        </div>
      </div>
    </section>
  );
}
