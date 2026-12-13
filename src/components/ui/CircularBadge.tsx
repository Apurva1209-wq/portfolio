"use client";

import React from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ArrowUpRight } from "lucide-react";

export function CircularBadge({ text = "OPEN TO WORK • FULL STACK DEVELOPER • " }: { text?: string }) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center select-none">
      <motion.div
        animate={reducedMotion ? {} : { rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path
            id="badgeCirclePath"
            d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
            fill="none"
          />
          <text className="font-mono text-[9px] uppercase tracking-[0.22em] fill-ink font-semibold">
            <textPath href="#badgeCirclePath" startOffset="0%">
              {text}
            </textPath>
          </text>
        </svg>
      </motion.div>

      {/* Center circle button / sticker */}
      <div className="w-10 h-10 rounded-full bg-peach border border-ink/20 shadow-md flex items-center justify-center text-ink z-10">
        <ArrowUpRight className="w-4 h-4" />
      </div>
    </div>
  );
}
