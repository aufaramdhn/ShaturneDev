"use client";

import { useMemo } from "react";
import * as THREE from "three";

function seededRandom(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;

  return value - Math.floor(value);
}

export function OrbitParticles() {
  const geometry = useMemo(() => {
    const positions = new Float32Array(620 * 3);

    for (let index = 0; index < 620; index += 1) {
      const radius = 6.5 + seededRandom(index + 1) * 8;
      const theta = seededRandom(index + 101) * Math.PI * 2;
      const phi = Math.acos(2 * seededRandom(index + 201) - 1);

      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[index * 3 + 2] = radius * Math.cos(phi) - 5;
    }

    const bufferGeometry = new THREE.BufferGeometry();
    bufferGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );

    return bufferGeometry;
  }, []);

  return (
    <points geometry={geometry}>
      <pointsMaterial
        color="#dffaff"
        opacity={0.74}
        size={0.036}
        sizeAttenuation
        transparent
      />
    </points>
  );
}
