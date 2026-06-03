import { CSSProperties } from "react";

import { createSignalLayers, createStarMap, SignalIntensity } from "@/lib/cosmic-ambience";
import { cn } from "@/lib/utils";

type StarStyle = CSSProperties & {
  "--star-delay": string;
  "--star-drift-x": string;
  "--star-drift-y": string;
  "--star-duration": string;
  "--star-opacity": number;
  "--star-size": string;
  "--star-twinkle-scale": number;
};

type StarlightFieldProps = {
  className?: string;
  count?: number;
  seed?: number;
};

type SectionAtmosphereProps = {
  className?: string;
  variant?: "constellation" | "receiver" | "signal";
};

export function StarlightField({
  className,
  count = 28,
  seed = 1,
}: StarlightFieldProps) {
  return (
    <div className={cn("starlight-field absolute inset-0", className)} aria-hidden="true">
      {createStarMap(count, seed).map((star, index) => (
        <span
          key={`${star.x}-${star.y}-${index}`}
          className={`star-speck star-speck-${star.tone}`}
          style={
            {
              "--star-delay": `${star.delay}s`,
              "--star-drift-x": `${star.driftX}px`,
              "--star-drift-y": `${star.driftY}px`,
              "--star-duration": `${star.duration}s`,
              "--star-opacity": star.opacity,
              "--star-size": `${star.size}px`,
              "--star-twinkle-scale": star.twinkleScale,
              left: `${star.x}%`,
              top: `${star.y}%`,
            } as StarStyle
          }
        />
      ))}
    </div>
  );
}

export function SignalWave({
  className,
  intensity = "ambient",
}: {
  className?: string;
  intensity?: SignalIntensity;
}) {
  return (
    <div
      className={cn("signal-wave", `signal-wave-${intensity}`, className)}
      aria-hidden="true"
    >
      {createSignalLayers(intensity).map((layer) => (
        <span className={`signal-layer-${layer}`} key={layer} />
      ))}
    </div>
  );
}

export function SectionAtmosphere({
  className,
  variant = "signal",
}: SectionAtmosphereProps) {
  return (
    <div
      className={cn("section-atmosphere", `section-atmosphere-${variant}`, className)}
      aria-hidden="true"
    >
      <StarlightField
        className="opacity-60"
        count={variant === "receiver" ? 18 : 12}
        seed={variant === "receiver" ? 32 : variant === "constellation" ? 24 : 18}
      />
      <SignalWave intensity={variant === "receiver" ? "feature" : "ambient"} />
    </div>
  );
}

export function ProjectSignalPreview({ index }: { index: number }) {
  const variants = ["wave", "orbit", "console"] as const;
  const variant = variants[index % variants.length];

  return (
    <div className={cn("project-preview", `project-preview-${variant}`)} aria-hidden="true">
      <StarlightField count={13} seed={44 + index} />
      <SignalWave intensity="feature" />
      <div className="project-preview-focus" />
      <div className="project-preview-trace" />
    </div>
  );
}
