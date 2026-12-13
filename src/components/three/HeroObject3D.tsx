"use client";

import React, { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

function FocalGeometry({ mouse }: { mouse: { x: number; y: number } }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      // Idle slow rotation
      meshRef.current.rotation.y += delta * 0.22;
      meshRef.current.rotation.x += delta * 0.14;

      // Damped mouse follow
      meshRef.current.position.x = THREE.MathUtils.lerp(
        meshRef.current.position.x,
        mouse.x * 0.35,
        0.05
      );
      meshRef.current.position.y = THREE.MathUtils.lerp(
        meshRef.current.position.y,
        mouse.y * 0.35,
        0.05
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.2;
      ringRef.current.rotation.x += delta * 0.12;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Glossy Peach Distorted Sphere */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
        <mesh ref={meshRef} position={[0, 0, 0]}>
          <icosahedronGeometry args={[1.2, 32]} />
          <MeshDistortMaterial
            color="#FF9F7A"
            emissive="#E8704A"
            emissiveIntensity={0.2}
            roughness={0.15}
            metalness={0.2}
            clearcoat={0.9}
            clearcoatRoughness={0.15}
            distort={0.36}
            speed={1.2}
            transparent
            opacity={0.94}
          />
        </mesh>
      </Float>

      {/* Orbiting Fine Metallic Ring */}
      <mesh ref={ringRef} position={[0, 0, -0.2]}>
        <torusGeometry args={[1.85, 0.02, 16, 80]} />
        <meshStandardMaterial
          color="#E8704A"
          roughness={0.25}
          metalness={0.7}
          transparent
          opacity={0.7}
        />
      </mesh>
    </group>
  );
}

export default function HeroObject3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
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

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reducedMotion || isMobile || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    setMouse({ x, y });
  };

  if (reducedMotion || isMobile) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-60 h-60 rounded-full bg-peach/25 blur-3xl pointer-events-none" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="w-full h-full relative overflow-visible select-none pointer-events-auto"
      style={{ minHeight: "340px" }}
    >
      {isInView && (
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-52 h-52 rounded-full bg-peach/20 blur-2xl animate-pulse" />
            </div>
          }
        >
          <Canvas
            camera={{ position: [0, 0, 4.6], fov: 42 }}
            dpr={[1, 1.5]}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            className="overflow-visible"
          >
            <ambientLight intensity={0.75} />
            <directionalLight position={[4, 5, 4]} intensity={1.6} color="#FFD9C7" />
            <directionalLight position={[-4, -3, -2]} intensity={0.6} color="#FF9F7A" />
            <pointLight position={[0, 0, 2]} intensity={0.8} color="#FFE1D5" />
            <FocalGeometry mouse={mouse} />
          </Canvas>
        </Suspense>
      )}
    </div>
  );
}
