import { Plus, RadioTower } from "lucide-react";

type DashboardTopbarProps = {
  title: string;
  description: string;
};

export function DashboardTopbar({ title, description }: DashboardTopbarProps) {
  return (
    <header className="dashboard-mobile-topbar flex min-w-0 flex-col gap-4 border-b border-border-glow bg-slate-950/42 px-4 py-5 backdrop-blur md:flex-row md:items-center md:justify-between lg:px-8">
      <div className="min-w-0">
        <p className="font-label flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-saturn-cyan">
          <RadioTower className="size-4" />
          Control Center
        </p>
        <h1 className="font-display mt-2 text-2xl font-semibold uppercase tracking-[0.06em] text-star-white sm:text-3xl md:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-gray">
          {description}
        </p>
      </div>
      <button
        type="button"
        className="font-label inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm bg-saturn-cyan px-4 text-xs font-bold uppercase tracking-[0.16em] text-cyan-950 shadow-[0_0_24px_rgba(34,211,238,0.25)] transition hover:bg-cyan-200 sm:w-auto md:self-end"
      >
        <Plus className="size-4" />
        New Entry
      </button>
    </header>
  );
}
