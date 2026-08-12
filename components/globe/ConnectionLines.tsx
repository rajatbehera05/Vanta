"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { GLOBAL_NODES, latLngToVector3 } from "./nodeData";

export function ConnectionLines({ radius = 2.4 }: { radius?: number }) {
  const particlesRef = useRef<THREE.Points>(null);

  const { lineObjects, particleCount, curveList } = useMemo(() => {
    const nodeMap = new Map(GLOBAL_NODES.map((n) => [n.id, n]));
    const lines: THREE.Line[] = [];
    const curves: THREE.CatmullRomCurve3[] = [];

    const lineMat = new THREE.LineBasicMaterial({
      color: new THREE.Color("#18F06E"),
      transparent: true,
      opacity: 0.35,
    });

    GLOBAL_NODES.forEach((source) => {
      source.connectedTo?.forEach((targetId) => {
        const target = nodeMap.get(targetId);
        if (!target) return;

        const startVec = new THREE.Vector3(...latLngToVector3(source.lat, source.lng, radius));
        const endVec = new THREE.Vector3(...latLngToVector3(target.lat, target.lng, radius));

        const midVec = new THREE.Vector3().addVectors(startVec, endVec).multiplyScalar(0.5);
        const distance = startVec.distanceTo(endVec);
        const elevation = radius + distance * 0.35;
        midVec.normalize().multiplyScalar(elevation);

        const curve = new THREE.CatmullRomCurve3([startVec, midVec, endVec]);
        const points = curve.getPoints(40);

        const geo = new THREE.BufferGeometry().setFromPoints(points);
        const lineMesh = new THREE.Line(geo, lineMat);
        lines.push(lineMesh);
        curves.push(curve);
      });
    });

    const particlesPerArc = 8;
    const totalParticles = curves.length * particlesPerArc;

    return {
      lineObjects: lines,
      particleCount: totalParticles,
      curveList: curves,
    };
  }, [radius]);

  const particleProgress = useRef<Float32Array>(
    new Float32Array(particleCount).map(() => Math.random())
  );

  useFrame((_, delta) => {
    if (!particlesRef.current) return;
    const geo = particlesRef.current.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    if (!posAttr) return;

    const posArr = posAttr.array as Float32Array;
    let pIdx = 0;
    const particlesPerArc = 8;

    curveList.forEach((curve) => {
      for (let i = 0; i < particlesPerArc; i++) {
        let t = particleProgress.current[pIdx] + delta * 0.25;
        if (t > 1) t -= 1;
        particleProgress.current[pIdx] = t;

        const pt = curve.getPoint(t);
        posArr[pIdx * 3] = pt.x;
        posArr[pIdx * 3 + 1] = pt.y;
        posArr[pIdx * 3 + 2] = pt.z;

        pIdx++;
      }
    });

    posAttr.needsUpdate = true;
  });

  const particleGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(particleCount * 3);
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [particleCount]);

  return (
    <group>
      {/* Pre-created Memoized Three Line Objects */}
      {lineObjects.map((lineObj, idx) => (
        <primitive key={idx} object={lineObj} />
      ))}

      {/* Traveling Data Signal Particles */}
      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          size={0.05}
          color="#29E6D0"
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
