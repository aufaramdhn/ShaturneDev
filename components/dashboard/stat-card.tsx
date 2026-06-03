import { LucideIcon } from "lucide-react";

type StatCardProps = {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
};

export function StatCard({ label, value, detail, icon: Icon }: StatCardProps) {
  return (
    <div className="rounded-lg border border-border-glow bg-slate-950/60 p-4 shadow-[0_0_28px_rgba(34,211,238,0.07)] sm:p-5">
      <div className="flex items-center justify-between gap-4">
        <p className="font-label text-xs font-bold uppercase tracking-[0.16em] text-muted-gray">
          {label}
        </p>
        <Icon className="size-5 text-saturn-cyan" />
      </div>
      <p className="font-display mt-5 text-3xl font-semibold text-star-white sm:text-4xl">
        {value}
      </p>
      <p className="mt-2 text-sm text-muted-gray">{detail}</p>
    </div>
  );
}
