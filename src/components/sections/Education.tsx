"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Education() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-label="Education"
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
              Academic Background
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-50">
            <span className="text-gradient-electric">Education</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="glass-panel rounded-3xl p-7 sm:p-8 border border-violet-400/25 hover:border-cyan-400/45 transition-colors flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-cyan-300">
                    <GraduationCap className="w-4 h-4" />
                    {edu.status}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-900/80 border border-violet-400/30 font-mono text-xs text-violet-200">
                    {edu.timeline}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-50">
                  {edu.degree}
                </h3>

                <p className="font-body text-sm sm:text-base text-slate-300">
                  {edu.institution}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-700/45 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  CGPA
                </span>
                <span className="font-display text-2xl font-bold text-gradient-electric">
                  {edu.cgpa}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
