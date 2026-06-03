import { ReactNode } from "react";

type SystemStateProps = {
  action?: ReactNode;
  description: string;
  eyebrow?: string;
  title: string;
};

export function SystemState({
  action,
  description,
  eyebrow = "System Status",
  title,
}: SystemStateProps) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-6 py-24 text-center">
      <div className="max-w-xl rounded-lg border border-border-glow bg-slate-950/70 p-8 shadow-[0_0_48px_rgba(34,211,238,0.14)] backdrop-blur">
        <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-saturn-cyan">
          {eyebrow}
        </p>
        <h1 className="font-display mt-4 text-3xl font-semibold uppercase tracking-[0.08em] text-star-white md:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted-gray md:text-base">
          {description}
        </p>
        {action ? <div className="mt-6">{action}</div> : null}
      </div>
    </div>
  );
}
