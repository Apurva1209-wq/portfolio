"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { experiences } from "@/data/experience";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.4"],
  });

  const lineHeight = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
  });

  const scaleY = useTransform(lineHeight, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      aria-label="Work Experience Section"
      className="py-24 sm:py-32 px-6 sm:px-10 max-w-content mx-auto bg-paper text-ink"
    >
      <div className="mb-14">
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-coral font-semibold mb-2">
          Folio Section // 03
        </div>
        <h2 className="font-display section-title text-ink font-normal tracking-tight">
          Work Experience
        </h2>
      </div>

      <div ref={containerRef} className="relative max-w-4xl pl-8 sm:pl-12 mt-10">
        {/* Vertical Line that Draws on Scroll */}
        <div className="absolute left-0 top-3 bottom-0 w-[2px] bg-border origin-top">
          <motion.div
            style={{ scaleY: reducedMotion ? 1 : scaleY }}
            className="w-full h-full bg-coral origin-top"
          />
        </div>

        {experiences.map((exp) => (
          <div key={exp.id} className="relative pb-8">
            {/* Timeline Dot */}
            <div className="absolute -left-[37px] sm:-left-[53px] top-1.5 w-4 h-4 rounded-full border-2 border-coral bg-paper" />

            <div className="space-y-6">
              {/* Entry Header */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-border pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-coral font-semibold block mb-1">
                    {exp.period} • Navi Mumbai, India
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink">
                    {exp.role}
                  </h3>
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-base sm:text-lg font-medium text-muted hover:text-coral transition-colors mt-1 underline underline-offset-4"
                  >
                    <span>{exp.company}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="font-mono text-xs px-3 py-1 rounded-full border border-border bg-paper-2 text-ink">
                  Active Trainee
                </div>
              </div>

              {/* Staggered Bullet Points */}
              <div className="space-y-3 pt-2">
                <span className="font-mono text-xs uppercase tracking-wider text-muted block mb-3">
                  Scope of Work & Technical Contributions:
                </span>
                <ul className="space-y-2.5 text-base sm:text-lg text-ink/90">
                  {exp.responsibilities.map((resp, rIdx) => (
                    <motion.li
                      key={rIdx}
                      initial={reducedMotion ? false : { opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: rIdx * 0.08 }}
                      className="flex items-start gap-3"
                    >
                      <span className="text-coral font-bold mt-1 shrink-0">✦</span>
                      <span>{resp}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Technologies Utilized */}
              <div className="pt-4 flex flex-wrap gap-2">
                {exp.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1 rounded-md text-xs font-mono bg-paper-2 border border-border text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
