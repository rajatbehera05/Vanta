"use client";

import React, { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export function GlobePlatform({ y = -3.2 }: { y?: number }) {
  const scanRingRef = useRef<THREE.Mesh>(null);
  const platformGroupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (scanRingRef.current) {
      scanRingRef.current.rotation.z += delta * 0.3;
    }
    if (platformGroupRef.current) {
      platformGroupRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group position={[0, y, 0]} ref={platformGroupRef}>
      {/* Outer Concentric Tech Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.2, 3.24, 64]} />
        <meshBasicMaterial color="#18F06E" transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>

      {/* Middle Concentric Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.5, 2.53, 64]} />
        <meshBasicMaterial color="#29E6D0" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>

      {/* Inner Disc Base */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.8, 64]} />
        <meshBasicMaterial color="#071016" transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      {/* Rotating Scanning Circle */}
      <mesh ref={scanRingRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.75, 1.82, 32]} />
        <meshBasicMaterial color="#18F06E" transparent opacity={0.45} side={THREE.DoubleSide} />
      </mesh>

      {/* Upward Vertical Light Column Beam */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[2.0, 1.2, 2.4, 32, 1, true]} />
        <meshBasicMaterial
          color="#18F06E"
          transparent
          opacity={0.05}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Radial Ticks Outer Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.15, 3.17, 16]} />
        <meshBasicMaterial color="#18F06E" transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
