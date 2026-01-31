"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function PointsLogic() {
  const pointsRef = useRef<THREE.Points>(null!);

  // Uniforms based on the original Oravia source code
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDistortion: { value: 0.15 },
      uSize: { value: 1.8 },
      uColor: { value: new THREE.Color("#0F172A") },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  );

  useFrame((state) => {
    const { clock, mouse } = state;
    // Continuous rotation
    pointsRef.current.rotation.y = clock.getElapsedTime() * 0.15;
    pointsRef.current.rotation.z = clock.getElapsedTime() * 0.05;

    // Shader updates
    uniforms.uTime.value = clock.getElapsedTime();
    uniforms.uMouse.value.x += (mouse.x - uniforms.uMouse.value.x) * 0.05;
    uniforms.uMouse.value.y += (mouse.y - uniforms.uMouse.value.y) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <boxGeometry args={[9, 9, 9, 40, 40, 40]} />
      <shaderMaterial
        transparent
        blending={THREE.NormalBlending}
        uniforms={uniforms}
        vertexShader={`
          uniform float uTime;
          uniform float uDistortion;
          uniform float uSize;
          uniform vec2 uMouse;
          varying float vNoise;

          float hash(vec3 p) {
            p = fract(p * 0.3183099 + 0.1);
            p *= 17.0;
            return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
          }

          float noise(vec3 x) {
            vec3 i = floor(x);
            vec3 f = fract(x);
            f = f * f * (3.0 - 2.0 * f);
            return mix(mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                       mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                       mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
          }

          void main() {
            vec3 pos = position;
            float n = noise(pos * 0.5 + uTime * 0.2);
            vNoise = n;
            vec3 newPos = pos + (normal * n * uDistortion);
            float dist = distance(uMouse * 10.0, newPos.xy);
            float interaction = smoothstep(6.0, 0.0, dist);
            newPos.z += interaction * 1.5;
            vec4 mvPosition = modelViewMatrix * vec4(newPos, 1.0);
            gl_Position = projectionMatrix * mvPosition;
            gl_PointSize = uSize * (20.0 / -mvPosition.z);
          }
        `}
        fragmentShader={`
          uniform vec3 uColor;
          varying float vNoise;
          void main() {
            vec2 center = gl_PointCoord - vec2(0.5);
            if (length(center) > 0.45) discard;
            vec3 color2 = vec3(0.25, 0.35, 0.45);
            gl_FragColor = vec4(mix(uColor, color2, vNoise), 1.0);
          }
        `}
      />
    </points>
  );
}

export default function HeroVisual() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <Canvas camera={{ position: [0, 0, 20], fov: 45 }}>
        <fogExp2 attach="fog" args={["#FAFAFA", 0.04]} />
        <PointsLogic />
      </Canvas>
    </div>
  );
}
