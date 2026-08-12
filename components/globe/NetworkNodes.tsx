"use client";

import React, { useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { GLOBAL_NODES, latLngToVector3, SecurityNode } from "./nodeData";

interface NetworkNodesProps {
  radius?: number;
  activeNodeId: string | null;
  onSelectNode: (node: SecurityNode) => void;
  onNodePositionsUpdate?: (positions: Map<string, { x: number; y: number; visible: boolean; depth: number }>) => void;
}

export function NetworkNodes({
  radius = 2.4,
  activeNodeId,
  onSelectNode,
  onNodePositionsUpdate,
}: NetworkNodesProps) {
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const pulseGroupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  useFrame((state, delta) => {
    // Pulse ring animations
    if (pulseGroupRef.current) {
      pulseGroupRef.current.children.forEach((child) => {
        const mesh = child as THREE.Mesh;
        if (mesh.userData.isPulseRing) {
          mesh.userData.scale = (mesh.userData.scale || 1) + delta * 1.6;
          if (mesh.userData.scale > 2.8) {
            mesh.userData.scale = 1;
          }
          mesh.scale.setScalar(mesh.userData.scale);
          const mat = mesh.material as THREE.MeshBasicMaterial;
          if (mat) {
            mat.opacity = Math.max(0, 1 - (mesh.userData.scale - 1) / 1.8) * 0.7;
          }
        }
      });
    }

    // Node 2D screen positions & visibility depth check
    if (onNodePositionsUpdate) {
      const posMap = new Map<string, { x: number; y: number; visible: boolean; depth: number }>();
      const widthHalf = state.size.width / 2;
      const heightHalf = state.size.height / 2;

      GLOBAL_NODES.forEach((node) => {
        const worldPos = new THREE.Vector3(...latLngToVector3(node.lat, node.lng, radius));
        const nodeWorld = worldPos.clone();
        if (pulseGroupRef.current?.parent) {
          nodeWorld.applyMatrix4(pulseGroupRef.current.parent.matrixWorld);
        }

        const camToNode = nodeWorld.clone().sub(camera.position).normalize();
        const normal = nodeWorld.clone().normalize();
        const isFacingCamera = normal.dot(camToNode.negate()) > 0.15;

        const projected = nodeWorld.clone().project(camera);
        const x = projected.x * widthHalf + widthHalf;
        const y = -(projected.y * heightHalf) + heightHalf;

        posMap.set(node.id, {
          x,
          y,
          visible: isFacingCamera,
          depth: projected.z,
        });
      });

      onNodePositionsUpdate(posMap);
    }
  });

  return (
    <group ref={pulseGroupRef}>
      {GLOBAL_NODES.map((node) => {
        const [x, y, z] = latLngToVector3(node.lat, node.lng, radius + 0.02);
        const isActive = activeNodeId === node.id;
        const isHovered = hoveredNodeId === node.id;

        const baseColor =
          node.status === "CRITICAL"
            ? "#18F06E"
            : node.status === "ELEVATED"
            ? "#29E6D0"
            : "#00C96B";

        // Normal direction vector for beacon beam orientation
        const dirVector = new THREE.Vector3(x, y, z).normalize();
        const beaconLength = node.status === "CRITICAL" ? 0.6 : node.status === "ELEVATED" ? 0.4 : 0.25;
        const beaconEnd = new THREE.Vector3(x, y, z).add(dirVector.clone().multiplyScalar(beaconLength));

        return (
          <group key={node.id} position={[x, y, z]}>
            {/* Core Node Dot */}
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelectNode(node);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredNodeId(node.id);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                setHoveredNodeId(null);
                document.body.style.cursor = "auto";
              }}
            >
              <sphereGeometry args={[isActive ? 0.075 : isHovered ? 0.065 : 0.048, 16, 16]} />
              <meshBasicMaterial color={baseColor} />
            </mesh>

            {/* Glowing Aura Shell */}
            <mesh>
              <sphereGeometry args={[isActive ? 0.12 : 0.08, 16, 16]} />
              <meshBasicMaterial color={baseColor} transparent opacity={0.35} />
            </mesh>

            {/* Expanding Pulsing Ring */}
            <mesh userData={{ isPulseRing: true }}>
              <ringGeometry args={[0.05, 0.075, 32]} />
              <meshBasicMaterial
                color={baseColor}
                transparent
                opacity={0.6}
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Vertical Cyber Beacon Ray Beam */}
            <line>
              <bufferGeometry>
                <bufferAttribute
                  attach="attributes-position"
                  args={[new Float32Array([0, 0, 0, dirVector.x * beaconLength, dirVector.y * beaconLength, dirVector.z * beaconLength]), 3]}
                />
              </bufferGeometry>
              <lineBasicMaterial color={baseColor} transparent opacity={0.65} linewidth={2} />
            </line>

            {/* Beacon Top Tip Marker */}
            <mesh position={[dirVector.x * beaconLength, dirVector.y * beaconLength, dirVector.z * beaconLength]}>
              <sphereGeometry args={[0.02, 12, 12]} />
              <meshBasicMaterial color={baseColor} />
            </mesh>

            {/* Interactive Tooltip on Hover */}
            {isHovered && (
              <Html distanceFactor={10} zIndexRange={[100, 0]}>
                <div className="pointer-events-none -translate-x-1/2 -translate-y-full mb-4 px-3.5 py-2.5 bg-vanta-card/95 backdrop-blur-xl border border-vanta-green/50 rounded-xl shadow-2xl text-xs font-mono-tech whitespace-nowrap text-vanta-text">
                  <div className="flex items-center gap-2 font-bold text-vanta-green mb-1">
                    <span className="w-2 h-2 rounded-full bg-vanta-green animate-ping" />
                    {node.name} ({node.country})
                  </div>
                  <div className="text-vanta-muted">
                    Threat Activity:{" "}
                    <span
                      className={
                        node.status === "CRITICAL"
                          ? "text-vanta-green font-bold"
                          : node.status === "ELEVATED"
                          ? "text-vanta-cyan font-bold"
                          : "text-vanta-text"
                      }
                    >
                      {node.status}
                    </span>
                  </div>
                  <div className="text-vanta-text font-medium mt-0.5">
                    {node.activeEvents} security events detected
                  </div>
                  {node.recentEvent && (
                    <div className="text-[10px] text-vanta-muted mt-1.5 italic border-t border-vanta-border pt-1">
                      {node.recentEvent}
                    </div>
                  )}
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}
