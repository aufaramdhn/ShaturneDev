export type CompanionPlanetProfile = {
  color: string;
  emissive: string;
  glow: string;
  key: "lower-right" | "upper-right";
  position: [number, number, number];
  ring?: {
    color: string;
    opacity: number;
    radius: number;
    tube: number;
  };
  rotationSpeed: number;
  scale: number;
};

export function createCompanionPlanets(): CompanionPlanetProfile[] {
  return [
    {
      color: "#8fb7ff",
      emissive: "#12346c",
      glow: "#60a5fa",
      key: "upper-right",
      position: [2.52, 1.74, -0.55],
      ring: {
        color: "#93c5fd",
        opacity: 0.34,
        radius: 1.36,
        tube: 0.012,
      },
      rotationSpeed: 0.28,
      scale: 0.24,
    },
    {
      color: "#d7b6ff",
      emissive: "#33144f",
      glow: "#a855f7",
      key: "lower-right",
      position: [2.6, -1.06, -0.32],
      rotationSpeed: -0.22,
      scale: 0.18,
    },
  ];
}
