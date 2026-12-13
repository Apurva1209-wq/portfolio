"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { useSceneQuality } from "@/hooks/useSceneQuality";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const LazySkillsGlobe = dynamic(
  () => import("@/components/three/SkillsGlobe3D"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[360px] sm:h-[440px] flex items-center justify-center">
        <div className="w-48 h-48 rounded-full border border-violet-500/30 bg-violet-500/10 blur-xl animate-pulse" />
      </div>
    ),
  }
);

function StaticGlobeFallback() {
  const flatSkills = portfolioData.skillCategories.flatMap((c) => c.skills).slice(0, 18);
  return (
    <div className="py-8 px-4 flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto">
      {flatSkills.map((skill, idx) => (
        <span
          key={skill}
          className={`px-3.5 py-1.5 rounded-full text-xs font-mono border ${
            idx % 2 === 0
              ? "bg-cyan-500/10 border-cyan-400/35 text-cyan-200"
              : "bg-violet-500/10 border-violet-400/35 text-violet-200"
          }`}
        >
          {skill}
        </span>
      ))}
    </div>
  );
}

export function Skills() {
  const { quality, isMobile } = useSceneQuality();
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="relative py-16 sm:py-24 px-5 sm:px-8"
    >
      <div className="max-w-content mx-auto space-y-10">
        {/* Section Header */}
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
              Technical Stack
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-50">
            Skills &amp; <span className="text-gradient-electric">Core Capabilities</span>
          </h2>
        </motion.div>

        {/* Rotating 3D Technology Globe */}
        <div className="glass-panel rounded-3xl border border-violet-500/25 overflow-hidden">
          {quality === "static" ? (
            <StaticGlobeFallback />
          ) : (
            <LazySkillsGlobe quality={quality} isMobile={isMobile} />
          )}
        </div>

        {/* Grouped Skills List Directly Below Globe */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {portfolioData.skillCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="glass-panel rounded-2xl p-6 border border-slate-700/40 hover:border-cyan-400/45 transition-colors flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-slate-50">
                  {category.name}
                </h3>
                <p className="font-body text-xs text-slate-400 mt-1 mb-4">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-[#040714]/70 border border-violet-400/25 text-xs font-mono text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
