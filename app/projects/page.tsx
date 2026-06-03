import type { Metadata } from "next";
import { ArrowUpRight, Code2 } from "lucide-react";

import { PublicPageShell } from "@/components/layout/public-page-shell";
import { GlassPanel } from "@/components/shared/glass-panel";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig } from "@/config/site.config";
import { getLandingContent } from "@/lib/landing-data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected ShaturneDev projects, experiments, and fullstack deployments.",
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const { projects } = await getLandingContent();

  return (
    <PublicPageShell>
      <main className="px-6 pb-24 pt-36 md:px-16 md:pt-44">
        <div className="mx-auto max-w-[1440px]">
          <SectionHeading
            index="Archive"
            eyebrow={siteConfig.name}
            title="Project Archives"
            description="A public archive of selected deployments, experiments, and technical explorations from the ShaturneDev orbit."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <GlassPanel
                key={project.title}
                className="flex min-h-80 flex-col p-6"
              >
                <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-saturn-cyan">
                  {project.category}
                </p>
                <h2 className="font-display mt-3 text-2xl font-semibold uppercase tracking-[0.06em]">
                  {project.title}
                </h2>
                <p className="mt-4 flex-1 text-sm leading-7 text-muted-gray">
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
              </GlassPanel>
            ))}
          </div>
        </div>
      </main>
    </PublicPageShell>
  );
}
