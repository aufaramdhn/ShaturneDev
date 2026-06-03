import { ArrowDown, Rocket } from "lucide-react";

import { HudButton } from "@/components/shared/hud-button";
import { SaturnStage } from "@/components/three/saturn-stage";

const keywords = ["Future", "Innovation", "Fullstack", "Scalable", "Orbit"];

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden px-4 pb-8 pt-24 md:px-10 md:pt-28">
      <div className="hero-shell hud-frame relative mx-auto flex min-h-[calc(100vh-8rem)] max-w-[1840px] items-end justify-center overflow-hidden border border-border-glow bg-space-black/35 pb-16 md:pb-20">
        <SaturnStage />
        <aside className="font-label absolute left-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-6 text-xs font-bold uppercase tracking-[0.26em] md:flex">
          {keywords.map((keyword, index) => (
            <span
              key={keyword}
              className={index === 0 ? "text-star-white" : "text-muted-gray/55"}
            >
              {index === 0 ? "> " : ""}
              {keyword}
            </span>
          ))}
        </aside>
        <div className="hero-content relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 text-center md:translate-y-2">
          <h1 className="font-display max-w-4xl text-4xl font-bold uppercase leading-[1.02] tracking-[0.07em] text-star-white drop-shadow-[0_0_22px_rgba(226,246,255,0.22)] sm:text-5xl md:text-6xl">
            Building Digital Experiences{" "}
            <span className="block bg-gradient-to-r from-saturn-cyan via-cyan-100 to-orbit-purple bg-clip-text text-transparent">
              Beyond The Orbit
            </span>
          </h1>
          <p className="font-body mt-5 max-w-2xl rounded-sm bg-space-black/20 px-2 text-base leading-8 text-slate-300 backdrop-blur-[2px] md:text-lg">
            I create modern fullstack web applications with clean interfaces,
            scalable backend systems, and immersive digital details.
          </p>
          <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <HudButton
              href="/projects"
              variant="primary"
              className="w-full sm:w-auto"
            >
              <Rocket className="size-4" />
              Explore Projects
            </HudButton>
          </div>
        </div>
        <div className="font-label absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-muted-gray">
          <ArrowDown className="size-4 text-saturn-cyan" />
          Scroll to explore
        </div>
      </div>
    </section>
  );
}
