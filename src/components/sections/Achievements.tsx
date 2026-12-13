"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Achievements() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="credentials"
      aria-label="Certifications and Achievements"
      className="relative py-16 sm:py-24 px-5 sm:px-8"
    >
      <div className="max-w-content mx-auto space-y-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-8 bg-gradient-to-r from-violet-400 to-cyan-400" />
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-300">
              Verified Milestones
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-50">
            Certifications &amp;{" "}
            <span className="text-gradient-electric">Achievements</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Certifications */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-3xl p-7 sm:p-8 border border-violet-400/25 space-y-5"
          >
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              <Award className="w-4 h-4" />
              <span>Certifications</span>
            </div>

            <div className="space-y-4">
              {portfolioData.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="p-4 rounded-2xl bg-[#040714]/65 border border-slate-700/45 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-slate-50">
                      {cert.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-slate-400 mt-0.5">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="self-start sm:self-center px-3 py-1 rounded-full bg-violet-500/15 border border-violet-400/35 font-mono text-xs text-violet-200 shrink-0">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="glass-panel rounded-3xl p-7 sm:p-8 border border-cyan-400/25 space-y-5"
          >
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-violet-300">
              <Trophy className="w-4 h-4 text-cyan-300" />
              <span>Achievements</span>
            </div>

            <div className="space-y-4">
              {portfolioData.achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`p-4 rounded-2xl border ${
                    ach.highlight
                      ? "bg-gradient-to-r from-violet-950/60 to-cyan-950/40 border-cyan-400/35"
                      : "bg-[#040714]/65 border-slate-700/45"
                  }`}
                >
                  <h3 className="font-display text-base sm:text-lg font-semibold text-slate-50">
                    {ach.title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-slate-300 mt-1">
                    {ach.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
