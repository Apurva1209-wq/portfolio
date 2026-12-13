"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const marqueeRow1 = [
  "ASP.NET Core 8",
  "React.js",
  "Next.js",
  "C#",
  "Node.js",
  "TypeScript",
  "MongoDB",
  "Tailwind CSS",
];

const marqueeRow2 = [
  "SignalR",
  "Express.js",
  "Entity Framework Core",
  "Three.js",
  "Generative AI",
  "Prisma ORM",
  "JWT Authentication",
  "MySQL",
];

export function Skills() {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [pausedMarquee, setPausedMarquee] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-label="Technical Skills Section"
      className="py-24 sm:py-32 bg-paper-2 border-y border-border text-ink overflow-hidden"
    >
      <div className="max-w-content mx-auto px-6 sm:px-10 mb-14">
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-coral font-semibold mb-2">
          Folio Section // 02
        </div>
        <h2 className="font-display section-title text-ink font-normal tracking-tight">
          Craft & Toolkit
        </h2>
        <p className="mt-4 text-base text-muted max-w-prose">
          Technical proficiencies categorized across client interfaces, backend architecture, relational/document persistence, and emerging AI technologies.
        </p>
      </div>

      {/* Row 1: Large Infinite Marquee in Display Type (Moving Left) */}
      <div
        onMouseEnter={() => setPausedMarquee(true)}
        onMouseLeave={() => setPausedMarquee(false)}
        className="w-full py-2 border-y border-border/80 select-none overflow-hidden"
      >
        <motion.div
          animate={
            reducedMotion || pausedMarquee
              ? {}
              : { x: ["0%", "-50%"] }
          }
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex items-center gap-10 whitespace-nowrap shrink-0"
        >
          {[...marqueeRow1, ...marqueeRow1, ...marqueeRow1].map((item, idx) => (
            <span key={idx} className="flex items-center gap-10">
              <span className="font-display text-4xl sm:text-6xl md:text-7xl italic text-ink/85 hover:text-coral transition-colors">
                {item}
              </span>
              <span className="text-coral text-2xl font-bold">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Row 2: Large Infinite Marquee in Display Type (Moving Right) */}
      <div
        onMouseEnter={() => setPausedMarquee(true)}
        onMouseLeave={() => setPausedMarquee(false)}
        className="w-full py-2 border-b border-border/80 select-none overflow-hidden bg-paper/40"
      >
        <motion.div
          animate={
            reducedMotion || pausedMarquee
              ? {}
              : { x: ["-50%", "0%"] }
          }
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          className="flex items-center gap-10 whitespace-nowrap shrink-0"
        >
          {[...marqueeRow2, ...marqueeRow2, ...marqueeRow2].map((item, idx) => (
            <span key={idx} className="flex items-center gap-10">
              <span className="font-display text-4xl sm:text-6xl md:text-7xl font-normal text-ink/80 hover:text-coral transition-colors">
                {item}
              </span>
              <span className="text-coral text-2xl font-bold">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Table-Style Categorized Ledger List */}
      <div className="max-w-content mx-auto px-6 sm:px-10 mt-16">
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-coral font-semibold mb-6">
          [ Categorized Competencies Table ]
        </div>

        <div className="border-t border-border divide-y divide-border">
          {skillCategories.map((category, idx) => (
            <div
              key={category.id}
              onMouseEnter={() => setHoveredRow(category.id)}
              onMouseLeave={() => setHoveredRow(null)}
              className={`py-6 px-4 -mx-4 rounded-xl transition-all duration-300 flex flex-col lg:flex-row lg:items-baseline justify-between gap-4 ${
                hoveredRow === category.id
                  ? "bg-peach-soft/50 shadow-sm"
                  : "hover:bg-paper/50"
              }`}
            >
              <div className="lg:w-1/4">
                <span className="font-mono text-xs text-muted block mb-1">
                  [ 0{idx + 1} ]
                </span>
                <h3 className="font-display text-2xl font-semibold text-ink">
                  {category.name}
                </h3>
              </div>

              <div className="lg:w-3/4 flex flex-wrap gap-2 items-center">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border/80 bg-paper text-xs font-mono text-ink shadow-sm hover:border-coral hover:text-coral transition-colors"
                  >
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
