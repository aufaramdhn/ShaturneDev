"use client";

import { RotateCcw } from "lucide-react";

import { SystemState } from "@/components/shared/system-state";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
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
            Retry Signal
          </button>
        }
        description={error.message || "The public interface hit an unexpected error."}
        eyebrow="Error"
        title="Signal Interrupted"
      />
    </main>
  );
}
