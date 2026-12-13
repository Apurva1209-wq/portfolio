"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { portfolioData } from "@/data/portfolio";

export function FloatingPhotoFrame() {
  const frameRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 180, mass: 0.25 };
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [10, -10]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-10, 10]),
    springConfig
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      className="relative flex items-center justify-center py-4 sm:py-6"
      style={{ perspective: "1100px" }}
    >
      {/* Glowing backdrop halos behind the 3D frame */}
      <div
        aria-hidden="true"
        className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-violet-600/25 blur-[70px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-cyan-500/20 blur-[60px] translate-x-6 translate-y-6 pointer-events-none"
      />

      {/* Rotating Outer Glowing Rings */}
      <motion.div
        aria-hidden="true"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className="absolute w-[310px] h-[310px] sm:w-[375px] sm:h-[375px] rounded-full border border-cyan-400/35 border-t-violet-400/80 shadow-[0_0_28px_rgba(34,211,238,0.22)] pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={reducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute w-[345px] h-[345px] sm:w-[415px] sm:h-[415px] rounded-full border border-dashed border-violet-400/35 pointer-events-none"
      />

      {/* Floating Interactive 3D Tilt Frame */}
      <motion.div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={reducedMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          rotateX: reducedMotion ? 0 : rotateX,
          rotateY: reducedMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="interactive-hover relative w-[240px] sm:w-[285px] lg:w-[310px] aspect-[3/4] rounded-3xl p-[2px] bg-gradient-to-br from-violet-500/75 via-cyan-400/60 to-violet-600/75 shadow-[0_24px_60px_-15px_rgba(4,7,20,0.9),0_0_38px_-8px_rgba(139,92,246,0.45)]"
      >
        <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#070B1E]">
          {/* Unaltered natural portrait cropped from top so head is never cut off */}
          <img
            src={portfolioData.profile.photoUrl}
            alt={`${portfolioData.profile.name} — ${portfolioData.profile.role}`}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-top select-none"
          />

          {/* Subtle bottom badge sitting strictly below the blazer area, never touching the face */}
          <div
            style={{ transform: "translateZ(22px)" }}
            className="absolute inset-x-3 bottom-3 px-3.5 py-2 rounded-xl bg-[#040714]/90 backdrop-blur-md border border-cyan-400/35 flex items-center justify-between text-[11px] font-mono text-slate-100 shadow-lg"
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22D3EE]" />
              <span>.NET Developer</span>
            </span>
            <span className="text-cyan-300">MCA 9.45</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
