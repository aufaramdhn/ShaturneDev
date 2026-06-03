"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { CameraRig } from "@/components/three/camera-rig";
import { OrbitGuide } from "@/components/three/orbit-guide";
import { OrbitParticles } from "@/components/three/orbit-particles";
import { SaturnPlanet } from "@/components/three/saturn-planet";
import { SaturnRing } from "@/components/three/saturn-ring";
import { usePrefersReducedMotion } from "@/components/three/use-prefers-reduced-motion";
import { CompanionPlanetProfile, createCompanionPlanets } from "@/lib/hero-celestial";

type CompanionPlanetProps = {
  motionScale: number;
  profile: CompanionPlanetProfile;
};

function CompanionPlanet({ motionScale, profile }: CompanionPlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const planetRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.position.set(
        profile.position[0],
        profile.position[1] + Math.sin(elapsed * 0.52 + profile.position[0]) * 0.035 * motionScale,
        profile.position[2],
      );
      groupRef.current.rotation.y = elapsed * profile.rotationSpeed * motionScale;
      groupRef.current.rotation.z = Math.sin(elapsed * 0.22) * 0.06 * motionScale;
    }

    if (planetRef.current) {
      planetRef.current.rotation.y = elapsed * 0.54 * motionScale;
    }
  });

  return (
    <group ref={groupRef} position={profile.position} scale={profile.scale}>
      <mesh ref={planetRef}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshStandardMaterial
          color={profile.color}
          emissive={profile.emissive}
          emissiveIntensity={0.65}
          metalness={0.05}
          roughness={0.72}
        />
      </mesh>
      <mesh scale={1.24}>
        <sphereGeometry args={[1, 32, 20]} />
        <meshBasicMaterial
          blending={THREE.AdditiveBlending}
          color={profile.glow}
          depthWrite={false}
          opacity={0.08}
          side={THREE.BackSide}
          transparent
        />
      </mesh>
      {profile.ring ? (
        <mesh rotation={[Math.PI / 2.7, 0, -0.34]}>
          <torusGeometry args={[profile.ring.radius, profile.ring.tube, 8, 128]} />
          <meshBasicMaterial
            blending={THREE.AdditiveBlending}
            color={profile.ring.color}
            depthWrite={false}
            opacity={profile.ring.opacity}
            transparent
          />
        </mesh>
      ) : null}
      <pointLight color={profile.glow} intensity={0.45} position={[0.25, 0.3, 0.55]} />
    </group>
  );
}

function SaturnSystem() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const motionScale = prefersReducedMotion ? 0.28 : 1;
  const companionPlanets = useMemo(() => createCompanionPlanets(), []);
  const planetRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Group>(null);
  const accentRingRef = useRef<THREE.Group>(null);
  const beaconRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();

    if (planetRef.current) {
      planetRef.current.rotation.y = elapsed * 0.68 * motionScale;
      planetRef.current.rotation.z = -0.2;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x =
        Math.PI / 2.54 + Math.sin(elapsed * 0.7 * motionScale) * 0.045 * motionScale;
      ringRef.current.rotation.z = -0.28 + elapsed * 0.18 * motionScale;
    }

    if (accentRingRef.current) {
      accentRingRef.current.rotation.x =
        Math.PI / 2.4 + Math.cos(elapsed * 0.58 * motionScale) * 0.04 * motionScale;
      accentRingRef.current.rotation.z = -0.18 - elapsed * 0.14 * motionScale;
    }

    if (beaconRef.current) {
      beaconRef.current.rotation.y = elapsed * 0.72 * motionScale;
      beaconRef.current.rotation.z = 0.38;
    }
  });

  return (
    <CameraRig>
      <OrbitGuide opacity={0.11} scale={1.58} />
      <OrbitGuide color="#8b5cf6" opacity={0.08} scale={2.02} />
      <SaturnRing accentRef={accentRingRef} mainRef={ringRef} />
      <SaturnPlanet planetRef={planetRef} />
      {companionPlanets.map((profile) => (
        <CompanionPlanet key={profile.key} motionScale={motionScale} profile={profile} />
      ))}
      <group ref={beaconRef}>
        <mesh position={[3.35, 0.12, 0]} scale={0.07}>
          <sphereGeometry args={[1, 24, 12]} />
          <meshBasicMaterial color="#f8fdff" />
        </mesh>
        <pointLight color="#e0faff" intensity={1.8} position={[3.35, 0.12, 0]} />
      </group>
      <directionalLight color="#e0faff" intensity={1.8} position={[-2.8, 3.4, 4.6]} />
      <pointLight color="#22d3ee" intensity={7.8} position={[-2.2, 1.8, 3.2]} />
      <pointLight color="#8b5cf6" intensity={5.2} position={[2.5, -1.1, 2.2]} />
    </CameraRig>
  );
}

export function SaturnScene() {
  return (
    <div
      className="absolute inset-0 z-[2] opacity-95 md:opacity-100"
      data-three-motion="active"
      data-three-scene="saturn"
    >
      <Canvas
        camera={{ fov: 36, position: [0, 0, 8.4] }}
        className="size-full"
        dpr={[1, 1.6]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor("#000000", 0);
        }}
      >
        <ambientLight intensity={0.44} />
        <fog attach="fog" args={["#020617", 7, 16]} />
        <OrbitParticles />
        <SaturnSystem />
      </Canvas>
    </div>
  );
}
