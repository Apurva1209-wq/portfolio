"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsDone(true);
    }, 1100);

    return () => clearTimeout(timer);
  }, []);

  const nameLetters = "APURVA PATIL".split("");

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="preloader"
          initial={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
          exit={{
            clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-between p-8 sm:p-12 bg-paper text-ink"
        >
          {/* Top minimal status */}
          <div className="w-full flex justify-between items-center text-xs font-mono uppercase tracking-widest text-muted">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-coral animate-ping" />
              Initialising Folio
            </span>
            <span>Navi Mumbai, IN</span>
          </div>

          {/* Center Masked Letter Slide Up */}
          <div className="overflow-hidden flex items-center justify-center">
            {nameLetters.map((char, index) => (
              <motion.span
                key={index}
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight ${
                  char === " " ? "mr-4" : ""
                }`}
              >
                {char}
              </motion.span>
            ))}
          </div>

          {/* Bottom Progress Bar */}
          <div className="w-full max-w-xs">
            <div className="w-full h-[1.5px] bg-border relative overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
                className="h-full bg-coral"
              />
            </div>
            <div className="flex justify-between items-center mt-2 text-[10px] font-mono text-muted">
              <span>Full Stack Developer</span>
              <span>2026 Edition</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
