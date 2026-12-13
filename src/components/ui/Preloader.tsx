"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Preloader() {
  const [isDone, setIsDone] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setIsDone(true);
      return;
    }

    const timer = setTimeout(() => {
      setIsDone(true);
    }, 600);

    return () => clearTimeout(timer);
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#040714] text-slate-50 select-none"
        >
          {/* Ambient radial glow */}
          <div className="absolute w-72 h-72 rounded-full bg-violet-600/20 blur-[90px]" />

          {/* Orbital Initials Emblem */}
          <div className="relative flex items-center justify-center w-28 h-28">
            <motion.div
              animate={reducedMotion ? {} : { rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-violet-500/40 border-t-cyan-400"
            />
            <motion.div
              animate={reducedMotion ? {} : { rotate: -360 }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
              className="absolute inset-2 rounded-full border border-cyan-400/30 border-b-violet-400"
            />
            <motion.span
              initial={reducedMotion ? false : { scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl font-bold tracking-wider text-gradient-electric"
            >
              {portfolioData.profile.initials}
            </motion.span>
          </div>

          <div className="mt-6 flex flex-col items-center gap-2">
            <div className="w-44 h-[2px] rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: reducedMotion ? 0.1 : 0.8, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
              />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-slate-400">
              Initializing 3D Space
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
