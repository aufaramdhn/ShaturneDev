"use client";

import * as THREE from "three";

type OrbitGuideProps = {
  color?: string;
  opacity: number;
  scale: number;
};

export function OrbitGuide({ color = "#22d3ee", opacity, scale }: OrbitGuideProps) {
  return (
    <mesh rotation={[Math.PI / 2.54, 0, -0.3]} scale={scale}>
      <torusGeometry args={[1.9, 0.0035, 8, 180]} />
      <meshBasicMaterial
        blending={THREE.AdditiveBlending}
        color={color}
        depthWrite={false}
        opacity={opacity}
        side={THREE.DoubleSide}
        transparent
      />
    </mesh>
  );
}
