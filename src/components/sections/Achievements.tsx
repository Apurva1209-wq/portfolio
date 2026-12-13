"use client";

import React from "react";
import { motion } from "framer-motion";
import { certifications, achievements } from "@/data/certifications";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Achievements() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      aria-label="Certifications & Achievements Section"
      className="py-24 sm:py-32 px-6 sm:px-10 max-w-content mx-auto bg-paper text-ink border-t border-border"
    >
      <div className="mb-14">
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-coral font-semibold mb-2">
          Folio Section // 06
        </div>
        <h2 className="font-display section-title text-ink font-normal tracking-tight">
          Honors & Certifications
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Left Column: Certifications Ledger (C1, C2...) */}
        <div>
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-coral font-semibold mb-6">
            [ Professional Certifications ]
          </div>

          <div className="border-t border-border divide-y divide-border">
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="py-5 flex items-start gap-4 hover:bg-paper-2/40 px-2 rounded transition-colors"
              >
                <span className="font-mono text-xs font-bold text-coral shrink-0 pt-1">
                  C0{idx + 1}
                </span>
                <div>
                  <h4 className="font-display text-xl sm:text-2xl font-bold text-ink">
                    {cert.title}
                  </h4>
                  <p className="font-mono text-xs text-muted mt-1">
                    {cert.issuer}
                  </p>
                  {cert.notes && (
                    <p className="font-mono text-xs text-coral mt-1.5 italic">
                      {cert.notes}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: Achievements Ledger (A1, A2...) */}
        <div>
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-coral font-semibold mb-6">
            [ Key Achievements ]
          </div>

          <div className="border-t border-border divide-y divide-border">
            {achievements.map((ach, idx) => (
              <motion.div
                key={ach.id}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className={`py-5 px-3 rounded transition-colors flex items-start gap-4 ${
                  ach.highlight
                    ? "bg-peach-soft/80 border border-peach/50"
                    : "hover:bg-paper-2/40"
                }`}
              >
                <span className="font-mono text-xs font-bold text-coral shrink-0 pt-1">
                  A0{idx + 1}
                </span>
                <div>
                  <h4 className="font-display text-lg sm:text-xl font-bold text-ink">
                    {ach.description}
                  </h4>
                  <span className="inline-block mt-1 font-mono text-[11px] uppercase tracking-wider text-muted font-medium">
                    {ach.title}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
