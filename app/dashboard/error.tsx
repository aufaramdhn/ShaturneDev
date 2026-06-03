"use client";

import { RotateCcw } from "lucide-react";

import { SystemState } from "@/components/shared/system-state";

type DashboardErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function DashboardError({ error, reset }: DashboardErrorProps) {
  return (
    <main className="min-h-screen bg-space-black text-star-white">
      <SystemState
        action={
          <button
            className="font-label inline-flex items-center gap-2 rounded-sm bg-saturn-cyan px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-cyan-950"
            onClick={reset}
            type="button"
          >
            <RotateCcw className="size-4" />
            Retry Control Center
          </button>
        }
        description={error.message || "The dashboard could not finish loading."}
        eyebrow="Dashboard Error"
        title="Control Signal Failed"
      />
    </main>
  );
}
