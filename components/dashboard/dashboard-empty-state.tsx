type DashboardEmptyStateProps = {
  description: string;
  title: string;
};

export function DashboardEmptyState({
  description,
  title,
}: DashboardEmptyStateProps) {
  return (
    <div className="border border-dashed border-border-glow bg-space-black/40 px-5 py-8 text-center">
      <p className="font-display text-lg font-semibold uppercase tracking-[0.08em] text-star-white">
        {title}
      </p>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-gray">
        {description}
      </p>
    </div>
  );
}
