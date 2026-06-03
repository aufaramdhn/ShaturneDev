"use client";

import { RefObject, useEffect, useMemo } from "react";
import * as THREE from "three";

import { createSaturnSurfaceData } from "@/lib/saturn-surface";

type SaturnPlanetProps = {
  planetRef?: RefObject<THREE.Mesh | null>;
};

const atmosphereVertexShader = `
  varying vec3 vNormal;
  varying vec3 vWorldPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const atmosphereFragmentShader = `
  varying vec3 vNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
    float rim = pow(1.0 - max(dot(vNormal, viewDirection), 0.0), 3.2);
    vec3 cyan = vec3(0.13, 0.83, 0.93);
    vec3 violet = vec3(0.42, 0.25, 0.82);
    vec3 color = mix(violet, cyan, gl_FragCoord.y / 900.0);
    gl_FragColor = vec4(color, rim * 0.9);
  }
`;

export function SaturnPlanet({ planetRef }: SaturnPlanetProps) {
  const surfaceTexture = useMemo(() => {
    const width = 768;
    const height = 384;
    const texture = new THREE.DataTexture(
      createSaturnSurfaceData(width, height),
      width,
      height,
      THREE.RGBAFormat,
    );

    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.needsUpdate = true;

    return texture;
  }, []);

  useEffect(() => () => surfaceTexture.dispose(), [surfaceTexture]);

  return (
    <>
      <mesh ref={planetRef}>
        <sphereGeometry args={[1.16, 128, 128]} />
        <meshPhysicalMaterial
          clearcoat={0.18}
          clearcoatRoughness={0.66}
          emissive="#061321"
          emissiveIntensity={0.45}
          map={surfaceTexture}
          metalness={0.08}
          roughness={0.78}
        />
      </mesh>
      <mesh scale={1.08}>
        <sphereGeometry args={[1.16, 96, 96]} />
        <shaderMaterial
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          fragmentShader={atmosphereFragmentShader}
          side={THREE.FrontSide}
          transparent
          vertexShader={atmosphereVertexShader}
        />
      </mesh>
      <mesh scale={1.22}>
        <sphereGeometry args={[1.16, 64, 64]} />
        <meshBasicMaterial
          blending={THREE.AdditiveBlending}
          color="#22d3ee"
          depthWrite={false}
          opacity={0.025}
          side={THREE.BackSide}
          transparent
        />
      </mesh>
    </>
  );
}
