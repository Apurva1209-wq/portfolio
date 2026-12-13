"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "@/context/ThemeContext";

function InteractivePolyhedron() {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const { colors } = useTheme();

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.8;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.4;
      ringRef.current.rotation.x += delta * 0.2;
    }
  });

  return (
    <Float speed={3} rotationIntensity={1.2} floatIntensity={1.5}>
      <group>
        {/* Core faceted mesh */}
        <mesh ref={meshRef}>
          <dodecahedronGeometry args={[1.2, 0]} />
          <meshStandardMaterial
            color={colors.accent}
            wireframe
            emissive={colors.accent}
            emissiveIntensity={0.5}
            roughness={0.1}
          />
        </mesh>

        {/* Orbiting ring */}
        <mesh ref={ringRef}>
          <torusGeometry args={[1.8, 0.03, 16, 64]} />
          <meshBasicMaterial
            color={colors.accentSoft}
            wireframe
            transparent
            opacity={0.7}
          />
        </mesh>
      </group>
    </Float>
  );
}

export function ProjectMiniScene() {
  const { theme } = useTheme();

  return (
    <div className="w-full h-full min-h-[220px] rounded-lg overflow-hidden bg-surface relative group">
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={theme === "dark" ? 0.6 : 0.8} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#E8896A" />
        <pointLight position={[-5, -5, -5]} intensity={0.8} color="#FFE4D6" />
        <InteractivePolyhedron />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={1.5}
        />
      </Canvas>
      <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-surface/90 border border-border text-[10px] font-mono text-muted select-none pointer-events-none">
        Interactive 3D Preview (Drag to orbit)
      </div>
    </div>
  );
}
