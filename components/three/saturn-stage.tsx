import { StarlightField } from "@/components/shared/cosmic-ambience";
import { SaturnScene } from "@/components/three/saturn-scene";

export function SaturnStage() {
  return (
    <div
      className="cosmic-stage pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div className="star-field absolute inset-0 opacity-35" />
      <StarlightField className="hero-starfield opacity-90" count={96} seed={9} />
      <div className="hud-grid absolute inset-0 opacity-[0.045]" />
      <div className="hero-nebula-wash" />
      <div className="hero-depth-plane" />
      <SaturnScene />
    </div>
  );
}
