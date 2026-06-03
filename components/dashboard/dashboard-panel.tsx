import { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type DashboardPanelProps = ComponentPropsWithoutRef<"section"> & {
  title?: string;
  description?: string;
};

export function DashboardPanel({
  title,
  description,
  className,
  children,
  ...props
}: DashboardPanelProps) {
  return (
    <section
      className={cn(
        "min-w-0 rounded-lg border border-border-glow bg-slate-950/55 p-4 shadow-[0_0_32px_rgba(34,211,238,0.08)] backdrop-blur sm:p-5",
        className,
      )}
      {...props}
    >
      {title ? (
        <div className="mb-5 border-b border-border-glow pb-4">
          <h2 className="font-display text-xl font-semibold uppercase tracking-[0.08em] text-star-white">
            {title}
          </h2>
          {description ? (
            <p className="mt-2 text-sm leading-6 text-muted-gray">
              {description}
            </p>
          ) : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}
