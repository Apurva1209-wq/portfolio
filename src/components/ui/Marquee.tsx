"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
} from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MarqueeProps {
  items: string[];
  baseVelocity?: number;
}

export function Marquee({
  items,
  baseVelocity = -1.5,
}: MarqueeProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  const skew = useTransform(smoothVelocity, [-1000, 1000], [-8, 8]);
  const reducedMotion = useReducedMotion();

  useAnimationFrame((t, delta) => {
    if (reducedMotion) return;
    let moveBy = baseVelocity * (delta / 1000) * 40;

    if (velocityFactor.get() < 0) {
      moveBy += velocityFactor.get() * moveBy;
    } else {
      moveBy += velocityFactor.get() * moveBy;
    }

    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (v) => `${(v % 50)}%`);

  return (
    <div className="w-full overflow-hidden border-y border-border py-4 bg-surface/30 backdrop-blur-sm select-none">
      <motion.div
        className="flex whitespace-nowrap gap-8 text-sm md:text-base font-mono uppercase tracking-widest text-muted/70"
        style={{ x: reducedMotion ? 0 : x, skewX: reducedMotion ? 0 : skew }}
      >
        {/* Repeat sequence 4 times for seamless infinite loop */}
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-8 shrink-0">
            {items.map((item, idx) => (
              <span key={idx} className="flex items-center gap-8">
                <span className="hover:text-peach transition-colors duration-200">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-peach/40" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
