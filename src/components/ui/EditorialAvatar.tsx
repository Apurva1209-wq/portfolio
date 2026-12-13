"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface EditorialAvatarProps {
  priority?: boolean;
  className?: string;
}

export function EditorialAvatar({
  priority = true,
  className = "",
}: EditorialAvatarProps) {
  const [imgError, setImgError] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  // Subtle cursor tilt (max 4 degrees)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 200 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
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
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={reducedMotion ? {} : { y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      style={{
        rotateX: reducedMotion ? 0 : rotateX,
        rotateY: reducedMotion ? 0 : rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative arch-frame overflow-hidden bg-gradient-to-b from-peach-soft via-paper to-paper-2 border border-border shadow-offset transition-shadow duration-300 ${className}`}
    >
      {!imgError ? (
        <div className="w-full h-full relative">
          <Image
            src="/images/apurva-profile.jpg"
            alt="Apurva Patil, Full Stack Developer"
            fill
            priority={priority}
            onError={() => setImgError(true)}
            className="object-cover object-top transition-transform duration-700 ease-out hover:scale-105"
            sizes="(max-width: 768px) 300px, 380px"
          />
        </div>
      ) : (
        /* Guaranteed Editorial Fallback with "AP" Initials on Peach Gradient */
        <div className="w-full h-full flex flex-col items-center justify-between p-6 sm:p-8 bg-gradient-to-b from-peach-soft via-paper to-peach/20 select-none">
          <div className="w-full flex justify-between items-center text-[11px] font-mono text-muted tracking-widest uppercase">
            <span>Portfolio Edition</span>
            <span>2026</span>
          </div>

          <div className="my-auto text-center">
            <span className="block font-display text-8xl sm:text-9xl italic text-ink leading-none">
              AP
            </span>
            <span className="mt-3 block text-sm font-mono uppercase tracking-widest text-coral font-bold">
              Apurva Patil
            </span>
            <span className="block text-[11px] font-mono text-muted mt-1">
              Full Stack Developer
            </span>
          </div>

          <div className="w-full text-center py-2 px-3 rounded-lg border border-coral/30 bg-paper/90 text-[10px] font-mono text-coral font-medium">
            Place photo at: public/images/apurva-profile.jpg
          </div>
        </div>
      )}
    </motion.div>
  );
}
