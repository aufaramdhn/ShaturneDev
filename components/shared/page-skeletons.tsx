import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type SkeletonBlockProps = {
  className?: string;
};

function SkeletonBlock({ className }: SkeletonBlockProps) {
  return <div className={cn("skeleton-shimmer rounded-sm", className)} />;
}

function SkeletonNav() {
  return (
    <div className="site-nav-shell mx-auto flex max-w-[1840px] items-center justify-between border border-border-glow bg-space-black/65 px-4 py-3 md:px-7">
      <SkeletonBlock className="h-8 w-44 md:w-64" />
      <div className="hidden gap-3 md:flex">
        <SkeletonBlock className="h-8 w-16" />
        <SkeletonBlock className="h-8 w-24" />
        <SkeletonBlock className="h-8 w-24" />
        <SkeletonBlock className="h-8 w-20" />
      </div>
      <SkeletonBlock className="h-11 w-24" />
    </div>
  );
}

function PublicSkeletonShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen overflow-hidden bg-space-black px-4 py-4 text-star-white md:px-10">
      <SkeletonNav />
      {children}
    </main>
  );
}

function PublicPageSkeleton({
  cards = 3,
  mode = "standard",
}: {
  cards?: number;
  mode?: "contact" | "list" | "standard" | "timeline";
}) {
  return (
    <PublicSkeletonShell>
      <section className="mx-auto max-w-[1440px] px-2 pb-20 pt-28 md:pt-36">
        <div className="max-w-3xl">
          <SkeletonBlock className="h-4 w-36" />
          <SkeletonBlock className="mt-5 h-12 w-full max-w-xl" />
          <SkeletonBlock className="mt-4 h-5 w-full max-w-2xl" />
          <SkeletonBlock className="mt-3 h-5 w-3/4 max-w-lg" />
        </div>
        {mode === "contact" ? (
          <div className="mt-12 max-w-3xl border border-border-glow bg-slate-950/50 p-6">
            <div className="grid gap-5 md:grid-cols-2">
              <SkeletonBlock className="h-14" />
              <SkeletonBlock className="h-14" />
            </div>
            <SkeletonBlock className="mt-5 h-14" />
            <SkeletonBlock className="mt-5 h-36" />
            <SkeletonBlock className="mt-6 h-14" />
          </div>
        ) : mode === "timeline" ? (
          <div className="mt-12 grid gap-4 lg:grid-cols-[0.75fr_1.25fr]">
            <SkeletonBlock className="h-56" />
            <div className="space-y-4">
              {Array.from({ length: 4 }, (_, index) => (
                <SkeletonBlock key={index} className="h-28" />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: cards }, (_, index) => (
              <div
                key={index}
                className="border border-border-glow bg-slate-950/45 p-5"
              >
                <SkeletonBlock className="h-36" />
                <SkeletonBlock className="mt-5 h-7 w-3/4" />
                <SkeletonBlock className="mt-4 h-4 w-full" />
                <SkeletonBlock className="mt-3 h-4 w-5/6" />
              </div>
            ))}
          </div>
        )}
      </section>
    </PublicSkeletonShell>
  );
}

export function HomePageSkeleton() {
  return (
    <PublicSkeletonShell>
      <section className="hud-frame relative mx-auto mt-6 min-h-[calc(100vh-8rem)] max-w-[1840px] overflow-hidden border border-border-glow bg-slate-950/40">
        <div className="hero-loading-orbit absolute left-1/2 top-1/2 size-[min(70vw,680px)] -translate-x-1/2 -translate-y-1/2 rounded-full" />
        <div className="absolute left-1/2 top-1/2 flex w-[min(48rem,88vw)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-5 text-center">
          <SkeletonBlock className="h-16 w-full" />
          <SkeletonBlock className="h-16 w-[82%]" />
          <SkeletonBlock className="h-5 w-[72%]" />
          <SkeletonBlock className="mt-4 h-12 w-full sm:w-56" />
        </div>
      </section>
    </PublicSkeletonShell>
  );
}

export function LoginPageSkeleton() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-space-black px-6 py-8 text-star-white">
      <div className="star-field absolute inset-0 opacity-35" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center">
        <section className="w-full max-w-md border border-border-glow bg-slate-950/72 p-6 shadow-[0_0_48px_rgba(34,211,238,0.16)] md:p-8">
          <SkeletonBlock className="mx-auto h-14 w-14" />
          <SkeletonBlock className="mx-auto mt-6 h-4 w-40" />
          <SkeletonBlock className="mx-auto mt-4 h-9 w-64 max-w-full" />
          <SkeletonBlock className="mx-auto mt-4 h-4 w-72 max-w-full" />
          <div className="mt-8 space-y-5">
            <SkeletonBlock className="h-14" />
            <SkeletonBlock className="h-14" />
            <SkeletonBlock className="h-14" />
          </div>
        </section>
      </div>
    </main>
  );
}

export function MissionPageSkeleton() {
  return <PublicPageSkeleton cards={6} mode="list" />;
}

export function ProjectsPageSkeleton() {
  return <PublicPageSkeleton cards={6} mode="list" />;
}

export function ServicesPageSkeleton() {
  return <PublicPageSkeleton cards={5} mode="list" />;
}

export function JourneyPageSkeleton() {
  return <PublicPageSkeleton mode="timeline" />;
}

export function ContactPageSkeleton() {
  return <PublicPageSkeleton mode="contact" />;
}

export function DashboardPageSkeleton() {
  return (
    <main className="dashboard-mobile-shell min-h-screen overflow-x-hidden bg-space-black text-star-white">
      <div className="star-field fixed inset-0 opacity-20" aria-hidden="true" />
      <div className="relative grid min-h-screen min-w-0 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="border-b border-border-glow bg-space-black/90 p-4 lg:min-h-screen lg:border-b-0 lg:border-r">
          <SkeletonBlock className="h-8 w-48" />
          <div className="dashboard-mobile-nav mt-5 flex gap-2 overflow-x-auto lg:flex-col">
            {Array.from({ length: 7 }, (_, index) => (
              <SkeletonBlock key={index} className="h-11 w-32 shrink-0 lg:w-full" />
            ))}
          </div>
        </aside>
        <section className="min-w-0">
          <header className="dashboard-mobile-topbar border-b border-border-glow bg-slate-950/42 px-5 py-5 lg:px-8">
            <SkeletonBlock className="h-4 w-40" />
            <SkeletonBlock className="mt-4 h-10 w-72 max-w-full" />
            <SkeletonBlock className="mt-3 h-4 w-full max-w-2xl" />
          </header>
          <div className="space-y-6 px-4 py-6 lg:px-8">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 4 }, (_, index) => (
                <SkeletonBlock key={index} className="h-36" />
              ))}
            </div>
            <div className="grid gap-5 xl:grid-cols-2">
              <SkeletonBlock className="h-80" />
              <SkeletonBlock className="h-80" />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
