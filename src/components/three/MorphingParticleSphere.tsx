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

  attribute vec3 aShapeB;
  attribute vec3 aShapeC;
  attribute vec3 aShapeD;
  attribute float aSeed;
  attribute float aLayer;

  varying float vMix;
  varying float vAlpha;

  void main() {
    // Smoothly morph between 4 distinct 3D formations across page scroll
    float s1 = smoothstep(0.06, 0.36, uScroll);
    float s2 = smoothstep(0.38, 0.68, uScroll);
    float s3 = smoothstep(0.70, 0.96, uScroll);

    vec3 basePos = mix(position, aShapeB, s1);
    basePos = mix(basePos, aShapeC, s2);
    basePos = mix(basePos, aShapeD, s3);

    vec3 dir = normalize(basePos + vec3(0.0001));

    // Organic harmonic breathing wave
    float wave1 = sin(basePos.x * 2.1 + uTime * 1.1 + aSeed * 6.2831);
    float wave2 = cos(basePos.y * 2.4 - uTime * 0.9 + basePos.z * 1.6);
    float wave3 = sin(basePos.z * 2.7 + uTime * 1.3 - basePos.x * 1.4);
    float morph = (wave1 * 0.45 + wave2 * 0.35 + wave3 * 0.2) * (0.14 + aLayer * 0.08);

    // Mouse-reactive magnetic ripple
    vec3 mouseDir = normalize(vec3(uMouse.x * 1.35, uMouse.y * 1.35, 0.95));
    float mouseAlignment = max(0.0, dot(dir, mouseDir));
    float mousePulse = pow(mouseAlignment, 3.0) * 0.32;

    vec3 displaced = basePos + dir * (morph + mousePulse);

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float sizeScale = uPointSize * (0.75 + 0.65 * aSeed + mousePulse * 1.0);
    gl_PointSize = clamp(sizeScale * uPixelRatio * (5.2 / max(1.0, -mvPosition.z)), 1.5, 22.0);

    vMix = clamp(0.42 + 0.45 * wave2 + s2 * 0.25 + mouseAlignment * 0.3, 0.0, 1.0);
    vAlpha = clamp(0.42 + 0.52 * (1.0 - aLayer * 0.32) + mouseAlignment * 0.22, 0.18, 0.96);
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

    float coreGlow = smoothstep(0.5, 0.05, dist);
    float hotCenter = smoothstep(0.22, 0.0, dist);
    vec3 color = mix(uColorViolet, uColorCyan, vMix);
    color = mix(color, vec3(0.92, 0.98, 1.0), hotCenter * 0.5);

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

  const particleCount = quality === "high" ? 2400 : 880;
  const starCount = quality === "high" ? 1200 : 380;

  const sphereGeometry = useMemo(() => {
    const posA = new Float32Array(particleCount * 3); // Sphere
    const posB = new Float32Array(particleCount * 3); // Spiral Helix
    const posC = new Float32Array(particleCount * 3); // Wave Lattice Tunnel
    const posD = new Float32Array(particleCount * 3); // Nebula Torus Ring
    const seeds = new Float32Array(particleCount);
    const layers = new Float32Array(particleCount);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < particleCount; i++) {
      const t = i / particleCount;
      const y = 1 - t * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const isOuter = i % 4 !== 0;

      // Shape A: Layered Morphing Sphere
      const rA = isOuter ? 1.75 : 1.24;
      posA[i * 3] = Math.cos(theta) * radiusAtY * rA;
      posA[i * 3 + 1] = y * rA;
      posA[i * 3 + 2] = Math.sin(theta) * radiusAtY * rA;

      // Shape B: Expanding 3D Helix Ribbon along depth
      const helixAngle = t * Math.PI * 14 + (i % 2) * Math.PI;
      const helixRadius = 1.65 + (i % 5) * 0.22;
      posB[i * 3] = Math.cos(helixAngle) * helixRadius;
      posB[i * 3 + 1] = (t - 0.5) * 6.5;
      posB[i * 3 + 2] = Math.sin(helixAngle) * helixRadius - 2.6;

      // Shape C: Cosmic Wave Tunnel Grid
      const cols = Math.ceil(Math.sqrt(particleCount));
      const gx = (i % cols) / cols - 0.5;
      const gz = Math.floor(i / cols) / cols - 0.5;
      const radial = Math.sqrt(gx * gx + gz * gz);
      posC[i * 3] = gx * 7.8;
      posC[i * 3 + 1] = Math.sin(radial * 12.0) * 0.85 + (isOuter ? 1.1 : -1.1);
      posC[i * 3 + 2] = gz * 8.5 - 5.8;

      // Shape D: Converging Torus Constellation
      const u = t * Math.PI * 2 * 5;
      const v = theta;
      const majorR = 2.6;
      const minorR = isOuter ? 0.85 : 0.45;
      posD[i * 3] = (majorR + minorR * Math.cos(v)) * Math.cos(u);
      posD[i * 3 + 1] = minorR * Math.sin(v) * 1.1;
      posD[i * 3 + 2] = (majorR + minorR * Math.cos(v)) * Math.sin(u) - 8.2;

      seeds[i] = ((i * 9301 + 49297) % 233280) / 233280;
      layers[i] = isOuter ? 0.0 : 1.0;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(posA, 3));
    geom.setAttribute("aShapeB", new THREE.BufferAttribute(posB, 3));
    geom.setAttribute("aShapeC", new THREE.BufferAttribute(posC, 3));
    geom.setAttribute("aShapeD", new THREE.BufferAttribute(posD, 3));
    geom.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    geom.setAttribute("aLayer", new THREE.BufferAttribute(layers, 1));
    return geom;
  }, [particleCount]);

  // Deep-space starfield extending along -Z for scroll depth
  const starGeometry = useMemo(() => {
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const violet = new THREE.Color("#8B5CF6");
    const cyan = new THREE.Color("#22D3EE");
    const white = new THREE.Color("#E2E8F0");

    for (let i = 0; i < starCount; i++) {
      const r1 = Math.sin(i * 12.9898) * 43758.5453;
      const r2 = Math.sin(i * 78.233) * 43758.5453;
      const r3 = Math.sin(i * 39.425) * 43758.5453;
      const fx = r1 - Math.floor(r1);
      const fy = r2 - Math.floor(r2);
      const fz = r3 - Math.floor(r3);

      positions[i * 3] = (fx - 0.5) * 26;
      positions[i * 3 + 1] = (fy - 0.5) * 18;
      positions[i * 3 + 2] = 5 - fz * 32;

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
      uPointSize: { value: quality === "high" ? 3.2 : 4.0 },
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
      dt * 4.5
    );

    if (groupRef.current) {
      const baseX = isMobile ? 0 : 1.45 * (1 - Math.min(1, scroll * 2.2));
      const baseY = isMobile ? 0.65 * (1 - Math.min(1, scroll * 2.5)) : 0.0;
      const targetX = baseX + targetMouseX * 0.2;
      const targetY = baseY + targetMouseY * 0.16 + Math.sin(elapsed * 0.55) * 0.06;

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

      groupRef.current.rotation.y += dt * 0.12;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetMouseY * 0.22,
        dt * 3
      );
      groupRef.current.scale.setScalar(isMobile ? 0.72 : 1.0);
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.y -= dt * 0.18;
      wireframeRef.current.rotation.z += dt * 0.1;
      const coreOpacity = Math.max(0.03, 0.18 * (1 - scroll * 1.4));
      (wireframeRef.current.material as THREE.MeshBasicMaterial).opacity = coreOpacity;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.22;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= dt * 0.16;
    }

    if (starfieldRef.current) {
      starfieldRef.current.rotation.y = THREE.MathUtils.lerp(
        starfieldRef.current.rotation.y,
        targetMouseX * 0.06,
        dt * 2
      );
      starfieldRef.current.rotation.x = THREE.MathUtils.lerp(
        starfieldRef.current.rotation.x,
        -targetMouseY * 0.05,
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
          opacity={0.82}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Scroll-morphing particle assembly */}
      <group ref={groupRef} position={[isMobile ? 0 : 1.45, isMobile ? 0.65 : 0, 0]}>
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

        <mesh ref={wireframeRef}>
          <icosahedronGeometry args={[0.92, quality === "high" ? 2 : 1]} />
          <meshBasicMaterial
            color="#8B5CF6"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>

        <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.35, 0]}>
          <torusGeometry args={[2.25, 0.007, 8, quality === "high" ? 100 : 56]} />
          <meshBasicMaterial
            color="#22D3EE"
            transparent
            opacity={0.28}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 3.1, -0.45, 0.2]}>
          <torusGeometry args={[2.45, 0.006, 8, quality === "high" ? 100 : 56]} />
          <meshBasicMaterial
            color="#A78BFA"
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>
    </>
  );
}
