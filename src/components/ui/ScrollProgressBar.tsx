"use client";

import React, { useEffect, useRef } from "react";
import { useLenis } from "@/hooks/useLenis";

export function ScrollProgressBar() {
  const { subscribeScrollProgress } = useLenis();
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return subscribeScrollProgress((progress) => {
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
    });
  }, [subscribeScrollProgress]);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[100] bg-slate-950/60 pointer-events-none"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.65)] will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
