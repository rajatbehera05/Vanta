"use client";

import React, { useMemo } from "react";
import * as THREE from "three";

const AtmosphereVertexShader = `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const AtmosphereFragmentShader = `
  varying vec3 vNormal;
  uniform vec3 color;
  void main() {
    float intensity = pow(0.6 - dot(vNormal, vec3(0, 0, 1.0)), 2.5);
    gl_FragColor = vec4(color, intensity * 0.7);
  }
`;

export function AtmosphereGlow({ radius = 2.4 }: { radius?: number }) {
  const uniforms = useMemo(
    () => ({
      color: { value: new THREE.Color("#18F06E") },
    }),
    []
  );

  return (
    <mesh scale={1.12}>
      <sphereGeometry args={[radius, 64, 64]} />
      <shaderMaterial
        vertexShader={AtmosphereVertexShader}
        fragmentShader={AtmosphereFragmentShader}
        uniforms={uniforms}
        blending={THREE.AdditiveBlending}
        side={THREE.BackSide}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
