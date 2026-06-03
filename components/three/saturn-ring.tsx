"use client";

import { RefObject } from "react";
import * as THREE from "three";

type SaturnRingProps = {
  accentRef?: RefObject<THREE.Group | null>;
  mainRef?: RefObject<THREE.Group | null>;
};

export function SaturnRing({ accentRef, mainRef }: SaturnRingProps) {
  return (
    <>
      <group ref={mainRef} rotation={[Math.PI / 2.54, 0, -0.3]}>
        {[
          { inner: 1.32, outer: 1.5, color: "#dfc7ac", opacity: 0.3 },
          { inner: 1.52, outer: 1.8, color: "#a4afbd", opacity: 0.24 },
          { inner: 1.84, outer: 2.2, color: "#597a94", opacity: 0.21 },
          { inner: 2.24, outer: 2.7, color: "#314760", opacity: 0.15 },
        ].map((ring) => (
          <mesh key={ring.inner}>
            <ringGeometry args={[ring.inner, ring.outer, 256]} />
            <meshBasicMaterial
              color={ring.color}
              depthWrite={false}
              opacity={ring.opacity}
              side={THREE.DoubleSide}
              transparent
            />
          </mesh>
        ))}
        <mesh>
          <ringGeometry args={[1.75, 1.785, 256]} />
          <meshBasicMaterial
            color="#e0faff"
            depthWrite={false}
            opacity={0.42}
            side={THREE.DoubleSide}
            transparent
          />
        </mesh>
      </group>
      <group ref={accentRef} rotation={[Math.PI / 2.48, 0, -0.26]}>
        <mesh>
          <ringGeometry args={[1.28, 2.76, 256]} />
          <meshBasicMaterial
            blending={THREE.AdditiveBlending}
            color="#22d3ee"
            depthWrite={false}
            opacity={0.07}
            side={THREE.DoubleSide}
            transparent
          />
        </mesh>
        <mesh>
          <ringGeometry args={[2.69, 2.73, 256]} />
          <meshBasicMaterial
            blending={THREE.AdditiveBlending}
            color="#8b5cf6"
            depthWrite={false}
            opacity={0.32}
            side={THREE.DoubleSide}
            transparent
          />
        </mesh>
      </group>
    </>
  );
}
