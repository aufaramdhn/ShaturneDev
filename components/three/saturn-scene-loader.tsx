"use client";

import dynamic from "next/dynamic";

function SaturnSceneFallback() {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      data-three-fallback="saturn"
    >
      <div className="relative mt-[-8vh] size-[min(78vw,820px)] animate-[float-signal_8s_ease-in-out_infinite] opacity-55">
        <div className="absolute left-1/2 top-1/2 h-[34%] w-[86%] -translate-x-1/2 -translate-y-1/2 -rotate-[10deg] rounded-[50%] border border-saturn-cyan/50 bg-[linear-gradient(90deg,transparent,rgba(34,211,238,0.18),rgba(139,92,246,0.18),transparent)] shadow-[0_0_52px_rgba(34,211,238,0.34)]" />
        <div className="absolute left-1/2 top-1/2 size-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-saturn-cyan/50 bg-[radial-gradient(circle_at_35%_30%,#e0faff_0%,#67e8f9_20%,#0e7490_48%,#020617_84%)] shadow-[0_0_110px_rgba(34,211,238,0.5)]" />
        <div className="absolute inset-0 animate-[slow-spin_42s_linear_infinite] rounded-full border border-dashed border-saturn-cyan/15" />
      </div>
    </div>
  );
}

const SaturnScene = dynamic(
  () => import("@/components/three/saturn-scene").then((mod) => mod.SaturnScene),
  {
    loading: SaturnSceneFallback,
    ssr: false,
  },
);

export function SaturnSceneLoader() {
  return <SaturnScene />;
}
