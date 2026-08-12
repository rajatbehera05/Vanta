"use client";

import React, { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export function OrbitalRings({ radius = 2.4 }: { radius?: number }) {
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const ring3Ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.08;
    if (ring2Ref.current) ring2Ref.current.rotation.y += delta * 0.05;
    if (ring3Ref.current) ring3Ref.current.rotation.x -= delta * 0.06;
  });

  return (
    <group>
      {/* Primary Tilted Orbital Scan Track */}
      <group ref={ring1Ref} rotation={[Math.PI / 3, Math.PI / 6, 0]}>
        <mesh>
          <ringGeometry args={[radius * 1.22, radius * 1.225, 128]} />
          <meshBasicMaterial color="#18F06E" transparent opacity={0.25} side={THREE.DoubleSide} />
        </mesh>
        {/* Orbital Marker Satellite Dots */}
        <mesh position={[radius * 1.22, 0, 0]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color="#18F06E" />
        </mesh>
        <mesh position={[-radius * 1.22, 0, 0]}>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshBasicMaterial color="#29E6D0" />
        </mesh>
      </group>

      {/* Secondary Cyan Orbital Ring */}
      <group ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 3, 0]}>
        <mesh>
          <ringGeometry args={[radius * 1.35, radius * 1.354, 128]} />
          <meshBasicMaterial color="#29E6D0" transparent opacity={0.18} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, radius * 1.35, 0]}>
          <sphereGeometry args={[0.03, 12, 12]} />
          <meshBasicMaterial color="#29E6D0" />
        </mesh>
      </group>

      {/* Tertiary Subtle Outer Radar Sweep Arc */}
      <group ref={ring3Ref} rotation={[0, Math.PI / 4, Math.PI / 4]}>
        <mesh>
          <ringGeometry args={[radius * 1.48, radius * 1.483, 128]} />
          <meshBasicMaterial color="#00C96B" transparent opacity={0.12} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}
