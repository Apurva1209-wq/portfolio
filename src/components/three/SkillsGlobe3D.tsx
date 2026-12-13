"use client";

import React, { Component, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { SceneQuality } from "@/hooks/useSceneQuality";
import { portfolioData } from "@/data/portfolio";

class GlobeErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function GlobeFallbackView() {
  const flatSkills = portfolioData.skillCategories.flatMap((c) => c.skills);
  return (
    <div className="py-8 px-4 flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto">
      {flatSkills.map((skill, idx) => (
        <span
          key={skill}
          className={`px-3.5 py-1.5 rounded-full text-xs font-mono border ${
            idx % 2 === 0
              ? "bg-cyan-500/10 border-cyan-400/35 text-cyan-200"
              : "bg-violet-500/10 border-violet-400/35 text-violet-200"
          }`}
        >
          {skill}
        </span>
      ))}
    </div>
  );
}

const GLOBE_SKILLS = [
  "C#",
  "ASP.NET Core 8",
  "Web API",
  "EF Core",
  "MVC",
  "LINQ",
  "ADO.NET",
  "JWT",
  "SignalR",
  "Clean Architecture",
  "RESTful APIs",
  "MySQL",
  "Oracle SQL",
  "MongoDB",
  "SQL Optimization",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "JavaScript",
  "Python",
  "Java",
  "Generative AI",
  "Prompt Engineering",
  "OCI",
];

function GlobeAssembly({
  quality,
  isMobile,
}: {
  quality: Exclude<SceneQuality, "static">;
  isMobile: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const items = useMemo(
    () => (quality === "lite" ? GLOBE_SKILLS.slice(0, 12) : GLOBE_SKILLS),
    [quality]
  );

  const nodes = useMemo(() => {
    const radius = isMobile ? 1.68 : 1.98;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return items.map((label, i) => {
      const y = 1 - (i / (items.length - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        label,
        position: [
          Math.cos(theta) * r * radius,
          y * radius * 0.88,
          Math.sin(theta) * r * radius,
        ] as [number, number, number],
        isCyan: i % 2 === 0,
      };
    });
  }, [items, isMobile]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Wireframe globe core */}
      <mesh>
        <icosahedronGeometry args={[isMobile ? 1.45 : 1.75, 2]} />
        <meshBasicMaterial
          color="#8B5CF6"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>

      {/* Equator & tilted energy rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[isMobile ? 1.68 : 2.02, 0.01, 8, 96]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 3.2, 0.4, 0]}>
        <torusGeometry args={[isMobile ? 1.74 : 2.08, 0.008, 8, 96]} />
        <meshBasicMaterial color="#A78BFA" transparent opacity={0.28} />
      </mesh>

      {/* Spherical technology nodes */}
      {nodes.map((node) => (
        <group key={node.label} position={node.position}>
          <mesh>
            <sphereGeometry args={[0.04, 10, 10]} />
            <meshBasicMaterial color={node.isCyan ? "#22D3EE" : "#A78BFA"} />
          </mesh>
          <Html center distanceFactor={isMobile ? 4.9 : 5.5} zIndexRange={[10, 0]}>
            <span
              className={`pointer-events-none select-none whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-mono backdrop-blur-md border shadow-sm ${
                node.isCyan
                  ? "bg-[#070B1E]/90 border-cyan-400/45 text-cyan-200"
                  : "bg-[#070B1E]/90 border-violet-400/45 text-violet-200"
              }`}
            >
              {node.label}
            </span>
          </Html>
        </group>
      ))}
    </group>
  );
}

export default function SkillsGlobe3D({
  quality,
  isMobile,
}: {
  quality: Exclude<SceneQuality, "static">;
  isMobile: boolean;
}) {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return <GlobeFallbackView />;
  }

  return (
    <GlobeErrorBoundary fallback={<GlobeFallbackView />}>
      <div className="flex flex-col">
        <div className="relative w-full h-[350px] sm:h-[430px] cursor-grab active:cursor-grabbing">
          <Canvas
            dpr={quality === "high" ? [1, 1.75] : [1, 1.2]}
            camera={{ position: [0, 0.15, isMobile ? 8.6 : 8.1], fov: 42 }}
            gl={{ antialias: quality === "high", alpha: true }}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener(
                "webglcontextlost",
                (event) => {
                  event.preventDefault();
                  setContextLost(true);
                },
                false
              );
            }}
            style={{ background: "transparent" }}
          >
            <ambientLight intensity={0.7} />
            <GlobeAssembly quality={quality} isMobile={isMobile} />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.85}
              rotateSpeed={0.65}
            />
          </Canvas>
        </div>
        <div className="border-t border-slate-800/70 bg-[#040714]/50 py-2.5 text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-300">
            Drag to rotate 3D technology globe
          </span>
        </div>
      </div>
    </GlobeErrorBoundary>
  );
}
