"use client";

import React, { Component, useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useLenis } from "@/hooks/useLenis";
import type { SceneQuality } from "@/hooks/useSceneQuality";
import { MorphingParticleSphere } from "./MorphingParticleSphere";
import { SpatialBackdropFallback } from "./SpatialBackdropFallback";

class WebGLErrorBoundary extends Component<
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

function CameraFlyThroughRig({
  scrollProgressRef,
  pointerRef,
  isMobile,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isMobile: boolean;
}) {
  const { camera } = useThree();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = scrollProgressRef.current;
    const mx = pointerRef.current.x;
    const my = pointerRef.current.y;

    // Continuous camera fly-through path on scroll
    const startZ = isMobile ? 7.0 : 6.1;
    const targetZ = startZ - s * 9.0;
    const targetX = (isMobile ? 0 : -0.15) + Math.sin(s * Math.PI) * 1.15 + mx * 0.25;
    const targetY = Math.cos(s * Math.PI * 0.8) * 0.22 - 0.22 + my * 0.18;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, dt * 3.2);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, dt * 3.2);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, dt * 3.2);

    camera.lookAt(
      (isMobile ? 0 : 0.75) * (1 - s),
      0,
      -4.0 * s
    );

    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = 45 + s * 10;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, dt * 3);
        camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}

export default function SpatialScene({
  quality,
  isMobile,
}: {
  quality: Exclude<SceneQuality, "static">;
  isMobile: boolean;
}) {
  const { scrollProgressRef } = useLenis();
  const pointerRef = useRef({ x: 0, y: 0 });
  const [contextLost, setContextLost] = React.useState(false);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  if (contextLost) {
    return <SpatialBackdropFallback staticMode />;
  }

  return (
    <WebGLErrorBoundary fallback={<SpatialBackdropFallback staticMode />}>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
      >
        <Canvas
          dpr={quality === "high" ? [1, 1.85] : [1, 1.25]}
          camera={{ position: [0, 0, 6.1], fov: 45, near: 0.1, far: 60 }}
          gl={{
            antialias: quality === "high",
            alpha: true,
            powerPreference: "high-performance",
          }}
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
          <fog attach="fog" args={["#040714", 8, 28]} />
          <CameraFlyThroughRig
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            isMobile={isMobile}
          />
          <MorphingParticleSphere
            quality={quality}
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
            isMobile={isMobile}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
