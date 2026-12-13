"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "@/context/ThemeContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

function ParticleTorus() {
  const ringRef = useRef<THREE.Group>(null);
  const { colors } = useTheme();

  const peach = new THREE.Color(colors.accent);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.2;
      ringRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={ringRef}>
        <mesh>
          <torusGeometry args={[1.5, 0.05, 16, 80]} />
          <meshStandardMaterial
            color={peach}
            emissive={peach}
            emissiveIntensity={0.4}
            roughness={0.2}
          />
        </mesh>
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.75, 0.02, 16, 60]} />
          <meshBasicMaterial color={peach} wireframe transparent opacity={0.4} />
        </mesh>
      </group>
    </Float>
  );
}

export default function ContactParticles() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 768px)");

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  if (reducedMotion || isMobile) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-[260px] relative select-none pointer-events-none opacity-80"
    >
      {isInView && (
        <Canvas
          camera={{ position: [0, 0, 4.2], fov: 45 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.9} />
          <directionalLight position={[3, 3, 3]} intensity={1.2} color="#FFE4D6" />
          <ParticleTorus />
        </Canvas>
      )}
    </div>
  );
}
