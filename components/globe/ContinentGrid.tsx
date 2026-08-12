"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { latLngToVector3 } from "./nodeData";

// Detailed landmass coordinate clusters covering major world regions
const LAND_BOUNDS = [
  // North America
  { minLat: 15, maxLat: 72, minLng: -168, maxLng: -52, density: 1.2 },
  { minLat: 25, maxLat: 50, minLng: -125, maxLng: -68, density: 1.5 },
  // Central & South America
  { minLat: -56, maxLat: 15, minLng: -82, maxLng: -34, density: 1.3 },
  // Western & Eastern Europe
  { minLat: 35, maxLat: 71, minLng: -10, maxLng: 42, density: 1.6 },
  // Africa
  { minLat: -35, maxLat: 37, minLng: -18, maxLng: 51, density: 1.2 },
  // Middle East & Central Asia
  { minLat: 12, maxLat: 48, minLng: 35, maxLng: 75, density: 1.4 },
  // South & East Asia
  { minLat: 5, maxLat: 65, minLng: 68, maxLng: 145, density: 1.6 },
  { minLat: 1, maxLat: 25, minLng: 95, maxLng: 128, density: 1.5 },
  // Australia & New Zealand
  { minLat: -44, maxLat: -10, minLng: 112, maxLng: 178, density: 1.3 },
  // Japan & UK & Islands
  { minLat: 30, maxLat: 46, minLng: 128, maxLng: 146, density: 1.8 },
  { minLat: 50, maxLat: 59, minLng: -11, maxLng: 2, density: 1.8 },
];

export function ContinentGrid({ radius = 2.4 }: { radius?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, pointCount } = useMemo(() => {
    const coords: Array<[number, number, number]> = [];

    LAND_BOUNDS.forEach((bound) => {
      const latStep = 1.2 / bound.density;
      const lngStep = 1.2 / bound.density;

      for (let lat = bound.minLat; lat <= bound.maxLat; lat += latStep) {
        for (let lng = bound.minLng; lng <= bound.maxLng; lng += lngStep) {
          // Organic coastline filter using harmonic sine functions
          const landFilter =
            Math.sin(lat * 0.12) * Math.cos(lng * 0.12) +
            Math.sin(lat * 0.25 + lng * 0.15) * 0.3;

          if (landFilter > -0.1) {
            // Subtle height variation for 3D depth texture
            const heightElev = radius + 0.008 + (Math.sin(lat * 0.5) * 0.004);
            const [x, y, z] = latLngToVector3(lat, lng, heightElev);
            coords.push([x, y, z]);
          }
        }
      }
    });

    const positions = new Float32Array(coords.length * 3);
    const colors = new Float32Array(coords.length * 3);
    const sizes = new Float32Array(coords.length);

    const greenColor = new THREE.Color("#18F06E");
    const cyanColor = new THREE.Color("#29E6D0");
    const darkGreen = new THREE.Color("#00C96B");
    const dimGreen = new THREE.Color("#073B1E");

    coords.forEach((coord, i) => {
      positions[i * 3] = coord[0];
      positions[i * 3 + 1] = coord[1];
      positions[i * 3 + 2] = coord[2];

      const rnd = Math.random();
      const col =
        rnd > 0.88
          ? cyanColor
          : rnd > 0.45
          ? greenColor
          : rnd > 0.25
          ? darkGreen
          : dimGreen;

      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;

      sizes[i] = rnd > 0.85 ? 0.032 : 0.022;
    });

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    return { geometry: geo, pointCount: coords.length };
  }, [radius]);

  // Subtle continuous wave animation across continent points
  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    const geo = pointsRef.current.geometry;
    const colorsAttr = geo.attributes.color as THREE.BufferAttribute;
    if (!colorsAttr) return;

    const colorsArr = colorsAttr.array as Float32Array;
    for (let i = 0; i < pointCount; i += 12) {
      const pulse = (Math.sin(time * 2 + i) + 1) * 0.5;
      if (pulse > 0.7) {
        colorsArr[i * 3] = 0.1;
        colorsArr[i * 3 + 1] = 0.95;
        colorsArr[i * 3 + 2] = 0.8;
      }
    }
    colorsAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.024}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
