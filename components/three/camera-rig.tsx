"use client";

import { useFrame } from "@react-three/fiber";
import { ReactNode, useEffect, useRef } from "react";
import * as THREE from "three";

import { usePrefersReducedMotion } from "@/components/three/use-prefers-reduced-motion";

type CameraRigProps = {
  children: ReactNode;
};

export function CameraRig({ children }: CameraRigProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const groupRef = useRef<THREE.Group>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    function updatePointer(event: PointerEvent) {
      pointerRef.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -((event.clientY / window.innerHeight) * 2 - 1),
      };
    }

    window.addEventListener("pointermove", updatePointer);

    return () => window.removeEventListener("pointermove", updatePointer);
  }, []);

  useFrame(({ camera, clock }) => {
    const elapsed = clock.getElapsedTime();
    const pointer = pointerRef.current;
    const motionScale = prefersReducedMotion ? 0.22 : 1;

    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      pointer.x * 0.28 * motionScale,
      0.035,
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      pointer.y * 0.18 * motionScale,
      0.035,
    );
    camera.lookAt(0, 0.16, 0);

    if (groupRef.current) {
      groupRef.current.rotation.x = -0.18 + pointer.y * 0.08 * motionScale;
      groupRef.current.rotation.y =
        pointer.x * 0.22 * motionScale +
        Math.sin(elapsed * 0.55 * motionScale) * 0.14 * motionScale;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0, 0.68, -0.7]}
      rotation={[-0.2, 0, 0]}
      scale={0.68}
    >
      {children}
    </group>
  );
}
