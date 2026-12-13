"use client";

import React from "react";
import { motion } from "framer-motion";
import { educationList } from "@/data/education";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Education() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-label="Education Section"
      className="py-24 sm:py-32 px-6 sm:px-10 max-w-content mx-auto bg-paper text-ink"
    >
      <div className="mb-14">
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-coral font-semibold mb-2">
          Folio Section // 05
        </div>
        <h2 className="font-display section-title text-ink font-normal tracking-tight">
          Education
        </h2>
      </div>

      {/* Ledger Style: Large Years/Labels Left, Details Right, Thin Rules */}
      <div className="border-t border-border divide-y divide-border">
        {educationList.map((item, idx) => (
          <motion.div
            key={idx}
            initial={reducedMotion ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="py-8 flex flex-col md:flex-row md:items-baseline justify-between gap-4 hover:bg-paper-2/40 px-3 -mx-3 rounded transition-colors"
          >
            {/* Left: Year / Period */}
            <div className="md:w-1/3">
              <span className="font-display text-3xl sm:text-4xl italic text-coral block font-medium">
                {idx === 0 ? "2025 — 2027" : "2022 — 2025"}
              </span>
              <span className="font-mono text-xs text-muted uppercase tracking-wider block mt-1">
                {item.status} • {item.timeline}
              </span>
            </div>

            {/* Right: Degree & Institution Details */}
            <div className="md:w-2/3">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-1">
                {item.degree}
              </h3>
              <p className="text-base text-muted font-medium">
                {item.institution}
              </p>
              {item.university && (
                <p className="font-mono text-xs text-muted/80 mt-1">
                  Affiliated with {item.university}
                </p>
              )}
              {item.cgpa && (
                <div className="inline-block mt-3 px-3 py-1 rounded bg-peach-soft text-ink font-mono text-xs font-semibold">
                  Latest Reported CGPA: {item.cgpa}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
