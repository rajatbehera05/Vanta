"use client";

import React, { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { ContinentGrid } from "./ContinentGrid";
import { AtmosphereGlow } from "./AtmosphereGlow";
import { NetworkNodes } from "./NetworkNodes";
import { ConnectionLines } from "./ConnectionLines";
import { OrbitalRings } from "./OrbitalRings";
import { SecurityNode } from "./nodeData";

interface GlobeProps {
  radius?: number;
  activeNodeId: string | null;
  onSelectNode: (node: SecurityNode) => void;
  onNodePositionsUpdate?: (positions: Map<string, { x: number; y: number; visible: boolean; depth: number }>) => void;
}

export function Globe({
  radius = 2.4,
  activeNodeId,
  onSelectNode,
  onNodePositionsUpdate,
}: GlobeProps) {
  const globeGroupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  // Continuous slow rotation + mouse parallax effect
  useFrame((state, delta) => {
    if (!globeGroupRef.current) return;

    // Continuous ambient slow Y rotation
    globeGroupRef.current.rotation.y += delta * 0.08;

    // Smooth subtle mouse tilt parallax
    const mouseX = state.pointer.x * 0.2;
    const mouseY = state.pointer.y * 0.15;

    targetRotation.current.x = THREE.MathUtils.lerp(targetRotation.current.x, mouseY, 0.05);
    targetRotation.current.y = THREE.MathUtils.lerp(targetRotation.current.y, mouseX, 0.05);

    globeGroupRef.current.rotation.x = targetRotation.current.x;
  });

  return (
    <group ref={globeGroupRef}>
      {/* Core Dark Sphere Mesh */}
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial
          color="#040A10"
          roughness={0.8}
          metalness={0.2}
        />
      </mesh>

      {/* Lat / Long Tech Grid Overlay */}
      <mesh>
        <sphereGeometry args={[radius + 0.002, 36, 18]} />
        <meshBasicMaterial
          color="#18F06E"
          wireframe
          transparent
          opacity={0.06}
        />
      </mesh>

      {/* High-tech Vector Continent Point Cloud */}
      <ContinentGrid radius={radius} />

      {/* Glowing Outer Atmospheric Edge Shader Halo */}
      <AtmosphereGlow radius={radius} />

      {/* Cybersecurity Activity Nodes */}
      <NetworkNodes
        radius={radius}
        activeNodeId={activeNodeId}
        onSelectNode={onSelectNode}
        onNodePositionsUpdate={onNodePositionsUpdate}
      />

      {/* 3D Arc Connection Lines & Traveling Data Signal Particles */}
      <ConnectionLines radius={radius} />

      {/* Tilted Satellite Scan Orbital Tracks */}
      <OrbitalRings radius={radius} />
    </group>
  );
}
