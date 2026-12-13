"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { portfolioData, type StatItem } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function AnimatedStatCard({
  stat,
  delay,
}: {
  stat: StatItem;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    reducedMotion ? stat.value : "0"
  );

  useEffect(() => {
    if (reducedMotion || !inView) {
      if (reducedMotion) setDisplayValue(stat.value);
      return;
    }

    const durationMs = 650;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = stat.numericValue * eased;
      const formatted = stat.decimals
        ? current.toFixed(stat.decimals)
        : Math.round(current).toString();
      setDisplayValue(`${formatted}${stat.suffix ?? ""}`);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(stat.value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, reducedMotion, stat]);

  return (
    <motion.div
      ref={ref}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay }}
      className="glass-panel rounded-2xl p-5 sm:p-6 border border-violet-400/20 hover:border-cyan-400/45 transition-colors"
    >
      <div className="font-display text-3xl sm:text-4xl font-bold text-gradient-electric">
        {displayValue}
      </div>
      <div className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-slate-300">
        {stat.label}
      </div>
    </motion.div>
  );
}

export function SummarySection() {
  const reducedMotion = useReducedMotion();
  const { profile } = portfolioData;

  return (
    <section
      id="summary"
      aria-label="Professional Summary"
      className="relative py-16 sm:py-24 px-5 sm:px-8"
    >
      <div className="max-w-content mx-auto space-y-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel rounded-3xl p-7 sm:p-10 lg:p-12 border border-violet-500/25 shadow-glass"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="h-[2px] w-8 bg-gradient-to-r from-violet-400 to-cyan-400" />
            <h2 className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-300">
              Summary
            </h2>
          </div>

          <p className="font-body text-base sm:text-xl text-slate-100/95 leading-relaxed max-w-4xl">
            {profile.summary}
          </p>
        </motion.div>

        {/* Animated Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {profile.stats.map((stat, idx) => (
            <AnimatedStatCard key={stat.label} stat={stat} delay={idx * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
