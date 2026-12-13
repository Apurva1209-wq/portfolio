"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { SceneQuality } from "@/hooks/useSceneQuality";

interface MorphingParticleSphereProps {
  quality: Exclude<SceneQuality, "static">;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  isMobile: boolean;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform float uPixelRatio;
  uniform float uPointSize;

  attribute float aSeed;
  attribute float aLayer;

  varying float vMix;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    vec3 dir = normalize(pos);

    // Multi-frequency harmonic morphing wave across the sphere
    float wave1 = sin(pos.x * 2.4 + uTime * 1.15 + aSeed * 6.2831);
    float wave2 = cos(pos.y * 2.8 - uTime * 0.95 + pos.z * 1.9);
    float wave3 = sin(pos.z * 3.1 + uTime * 1.4 - pos.x * 1.5);
    float morph = (wave1 * 0.45 + wave2 * 0.35 + wave3 * 0.2) * (0.14 + aLayer * 0.08);

    // Mouse-reactive magnetic field perturbation
    vec3 mouseDir = normalize(vec3(uMouse.x * 1.4, uMouse.y * 1.4, 0.9));
    float mouseAlignment = max(0.0, dot(dir, mouseDir));
    float mousePulse = pow(mouseAlignment, 3.0) * 0.34;

    // Gentle scroll-driven dispersion during fly-through
    float expand = 1.0 + uScroll * (0.35 + aLayer * 0.45);
    vec3 displaced = dir * (length(pos) * expand + morph + mousePulse);

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float sizeScale = uPointSize * (0.75 + 0.65 * aSeed + mousePulse * 1.1);
    gl_PointSize = clamp(sizeScale * uPixelRatio * (5.2 / max(1.0, -mvPosition.z)), 1.5, 22.0);

    vMix = clamp(0.5 + 0.5 * wave2 + mouseAlignment * 0.35, 0.0, 1.0);
    vAlpha = clamp(0.45 + 0.55 * (1.0 - aLayer * 0.35) + mouseAlignment * 0.25, 0.2, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorViolet;
  uniform vec3 uColorCyan;

  varying float vMix;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    float coreGlow = smoothstep(0.5, 0.04, dist);
    float hotCenter = smoothstep(0.22, 0.0, dist);
    vec3 color = mix(uColorViolet, uColorCyan, vMix);
    color = mix(color, vec3(0.92, 0.98, 1.0), hotCenter * 0.55);

    gl_FragColor = vec4(color, coreGlow * vAlpha);
  }
`;

export function MorphingParticleSphere({
  quality,
  pointerRef,
  scrollProgressRef,
  isMobile,
}: MorphingParticleSphereProps) {
  const groupRef = useRef<THREE.Group>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const starfieldRef = useRef<THREE.Points>(null);

  const particleCount = quality === "high" ? 2600 : 950;
  const starCount = quality === "high" ? 1300 : 420;

  // Layered Fibonacci particle sphere (outer + inner shell)
  const sphereGeometry = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const seeds = new Float32Array(particleCount);
    const layers = new Float32Array(particleCount);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < particleCount; i++) {
      const t = i / particleCount;
      const y = 1 - t * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;

      // Alternate between primary outer shell and deeper inner shell
      const isOuter = i % 4 !== 0;
      const baseRadius = isOuter ? 1.62 : 1.18;

      positions[i * 3] = Math.cos(theta) * radiusAtY * baseRadius;
      positions[i * 3 + 1] = y * baseRadius;
      positions[i * 3 + 2] = Math.sin(theta) * radiusAtY * baseRadius;

      seeds[i] = ((i * 9301 + 49297) % 233280) / 233280;
      layers[i] = isOuter ? 0.0 : 1.0;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geom.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    geom.setAttribute("aLayer", new THREE.BufferAttribute(layers, 1));
    return geom;
  }, [particleCount]);

  // Deep-space starfield extending along Z for scroll fly-through parallax
  const starGeometry = useMemo(() => {
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const violet = new THREE.Color("#8B5CF6");
    const cyan = new THREE.Color("#22D3EE");
    const white = new THREE.Color("#E2E8F0");

    for (let i = 0; i < starCount; i++) {
      // Deterministic pseudo-random spread
      const r1 = Math.sin(i * 12.9898) * 43758.5453;
      const r2 = Math.sin(i * 78.233) * 43758.5453;
      const r3 = Math.sin(i * 39.425) * 43758.5453;
      const fx = r1 - Math.floor(r1);
      const fy = r2 - Math.floor(r2);
      const fz = r3 - Math.floor(r3);

      positions[i * 3] = (fx - 0.5) * 24;
      positions[i * 3 + 1] = (fy - 0.5) * 16;
      positions[i * 3 + 2] = 4 - fz * 26;

      const c = i % 5 === 0 ? cyan : i % 3 === 0 ? violet : white;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geom;
  }, [starCount]);

  // Soft circular star sprite texture so close stars never look square
  const starTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.28, "rgba(226, 232, 240, 0.85)");
    grad.addColorStop(0.65, "rgba(139, 92, 246, 0.25)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const shaderUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uPixelRatio: {
        value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1,
      },
      uPointSize: { value: quality === "high" ? 3.4 : 4.2 },
      uColorViolet: { value: new THREE.Color("#8B5CF6") },
      uColorCyan: { value: new THREE.Color("#22D3EE") },
    }),
    [quality]
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;
    const scroll = scrollProgressRef.current;
    const targetMouseX = pointerRef.current.x;
    const targetMouseY = pointerRef.current.y;

    // Smooth shader uniform updates
    shaderUniforms.uTime.value = elapsed;
    shaderUniforms.uMouse.value.x = THREE.MathUtils.lerp(
      shaderUniforms.uMouse.value.x,
      targetMouseX,
      dt * 4.5
    );
    shaderUniforms.uMouse.value.y = THREE.MathUtils.lerp(
      shaderUniforms.uMouse.value.y,
      targetMouseY,
      dt * 4.5
    );
    shaderUniforms.uScroll.value = THREE.MathUtils.lerp(
      shaderUniforms.uScroll.value,
      scroll,
      dt * 5
    );

    if (groupRef.current) {
      // Desktop places the sphere to the right of the hero copy; mobile places it cleanly in the upper showcase zone
      const baseX = isMobile ? 0 : 1.55;
      const baseY = isMobile ? 1.55 : 0.0;
      const targetX = baseX + targetMouseX * 0.22 - scroll * (isMobile ? 0 : 0.8);
      const targetY = baseY + targetMouseY * 0.18 + Math.sin(elapsed * 0.6) * 0.07;

      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetX,
        dt * 3.5
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        dt * 3.5
      );

      groupRef.current.rotation.y += dt * 0.14;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetMouseY * 0.28,
        dt * 3
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -targetMouseX * 0.18,
        dt * 3
      );

      const scale = isMobile ? 0.62 : 1.0;
      groupRef.current.scale.setScalar(scale);
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.y -= dt * 0.2;
      wireframeRef.current.rotation.z += dt * 0.12;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.25;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= dt * 0.18;
    }

    if (starfieldRef.current) {
      starfieldRef.current.rotation.y = THREE.MathUtils.lerp(
        starfieldRef.current.rotation.y,
        targetMouseX * 0.08,
        dt * 2
      );
      starfieldRef.current.rotation.x = THREE.MathUtils.lerp(
        starfieldRef.current.rotation.x,
        -targetMouseY * 0.06,
        dt * 2
      );
    }
  });

  return (
    <>
      {/* Deep-space starfield */}
      <points ref={starfieldRef} geometry={starGeometry}>
        <pointsMaterial
          size={quality === "high" ? 0.095 : 0.11}
          map={starTexture ?? undefined}
          alphaTest={0.01}
          vertexColors
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Hero Morphing Particle Sphere assembly */}
      <group ref={groupRef} position={[isMobile ? 0 : 1.55, isMobile ? 1.55 : 0, 0]}>
        {/* Outer & inner morphing particle shells */}
        <points geometry={sphereGeometry}>
          <shaderMaterial
            vertexShader={VERTEX_SHADER}
            fragmentShader={FRAGMENT_SHADER}
            uniforms={shaderUniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        {/* Inner luminous wireframe core */}
        <mesh ref={wireframeRef}>
          <icosahedronGeometry args={[0.92, quality === "high" ? 2 : 1]} />
          <meshBasicMaterial
            color="#8B5CF6"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>

        {/* Inner glowing plasma core */}
        <mesh>
          <sphereGeometry args={[0.42, 24, 24]} />
          <meshBasicMaterial
            color="#22D3EE"
            transparent
            opacity={0.14}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Dual tilted orbital energy rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.35, 0]}>
          <torusGeometry args={[2.15, 0.008, 8, quality === "high" ? 110 : 64]} />
          <meshBasicMaterial
            color="#22D3EE"
            transparent
            opacity={0.35}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 3.1, -0.45, 0.2]}>
          <torusGeometry args={[2.35, 0.007, 8, quality === "high" ? 110 : 64]} />
          <meshBasicMaterial
            color="#A78BFA"
            transparent
            opacity={0.28}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>
    </>
  );
}
