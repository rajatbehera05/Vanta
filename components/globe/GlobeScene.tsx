"use client";

import React, { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Globe } from "./Globe";
import { GlobePlatform } from "./GlobePlatform";
import { Particles } from "./Particles";
import { SecurityNode } from "./nodeData";

interface GlobeSceneProps {
  activeNodeId: string | null;
  onSelectNode: (node: SecurityNode) => void;
  onNodePositionsUpdate?: (positions: Map<string, { x: number; y: number; visible: boolean; depth: number }>) => void;
}

export function GlobeScene({
  activeNodeId,
  onSelectNode,
  onNodePositionsUpdate,
}: GlobeSceneProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-vanta-bg">
        <div className="flex items-center gap-3 text-vanta-green font-mono-tech text-xs tracking-widest uppercase">
          <span className="w-2 h-2 rounded-full bg-vanta-green animate-ping" />
          Initializing 3D Security Mesh...
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0.4, 6.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 2]}
      >
        {/* Ambient & Cyber Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 8, 5]} intensity={1.2} color="#F5F7F7" />
        <pointLight position={[-6, -4, -4]} intensity={1.5} color="#18F06E" />
        <pointLight position={[6, 4, 4]} intensity={1.0} color="#29E6D0" />

        {/* 3D Earth Globe */}
        <Globe
          radius={2.3}
          activeNodeId={activeNodeId}
          onSelectNode={onSelectNode}
          onNodePositionsUpdate={onNodePositionsUpdate}
        />

        {/* Underlying Tech Platform */}
        <GlobePlatform y={ -3.1 } />

        {/* Ambient Space Particles */}
        <Particles count={200} />

        {/* Camera Orbit Controls (Restrained & Smooth) */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.4}
          autoRotate={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.7}
        />
      </Canvas>
    </div>
  );
}
