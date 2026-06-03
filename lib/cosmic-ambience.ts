export type CosmicStar = {
  delay: number;
  driftX: number;
  driftY: number;
  duration: number;
  opacity: number;
  size: number;
  tone: "cyan" | "violet" | "white";
  twinkleScale: number;
  x: number;
  y: number;
};

export type SignalIntensity = "ambient" | "feature" | "hero";

export type SignalLayer = "bloom" | "core" | "cyan" | "halo" | "secondary" | "violet";

const signalLayers: SignalLayer[] = ["violet", "cyan", "halo", "secondary", "core", "bloom"];

function seededUnit(seed: number) {
  const value = Math.sin(seed * 91.913 + 17.171) * 43758.5453123;

  return value - Math.floor(value);
}

export function createStarMap(count: number, seed = 1): CosmicStar[] {
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError("Star count must be a non-negative integer.");
  }

  return Array.from({ length: count }, (_, index) => {
    const cursor = seed * 101 + index * 17;
    const toneValue = seededUnit(cursor + 5);

    return {
      x: Number((seededUnit(cursor + 1) * 100).toFixed(2)),
      y: Number((seededUnit(cursor + 2) * 100).toFixed(2)),
      size: Number((0.7 + seededUnit(cursor + 3) * 2.25).toFixed(2)),
      opacity: Number((0.28 + seededUnit(cursor + 4) * 0.67).toFixed(2)),
      duration: Number((3.8 + seededUnit(cursor + 6) * 6.4).toFixed(2)),
      delay: Number((-seededUnit(cursor + 7) * 8).toFixed(2)),
      driftX: Number((-1.6 + seededUnit(cursor + 8) * 3.2).toFixed(2)),
      driftY: Number((-1.6 + seededUnit(cursor + 9) * 3.2).toFixed(2)),
      twinkleScale: Number((0.82 + seededUnit(cursor + 10) * 0.5).toFixed(2)),
      tone: toneValue < 0.17 ? "violet" : toneValue < 0.4 ? "cyan" : "white",
    };
  });
}

export function createSignalLayers(intensity: SignalIntensity = "ambient"): SignalLayer[] {
  const layerCount = {
    ambient: 4,
    feature: 5,
    hero: 6,
  }[intensity];

  return signalLayers.slice(0, layerCount);
}
