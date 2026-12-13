"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-label="Work Experience"
      className="relative py-16 sm:py-24 px-5 sm:px-8"
    >
      <div className="max-w-content mx-auto space-y-12">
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
              Career Trajectory
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-50">
            Work <span className="text-gradient-electric">Experience</span>
          </h2>
        </motion.div>

        {/* Scroll-Drawn Glowing Timeline */}
        <div className="relative pl-8 sm:pl-12 space-y-8">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] bg-slate-800/80 rounded-full"
          />

          {/* Glowing animated line that draws on scroll */}
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{
              transformOrigin: "top center",
              transform: reducedMotion ? "scaleY(1)" : "scaleY(0)",
            }}
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-cyan-400 via-violet-500 to-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.8)] rounded-full"
          />

          {portfolioData.experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={reducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="relative"
            >
              {/* Timeline glowing node */}
              <span
                aria-hidden="true"
                className={`absolute -left-[28px] sm:-left-[40px] top-6 w-4 h-4 rounded-full border-2 ${
                  exp.current
                    ? "bg-cyan-400 border-slate-950 shadow-[0_0_18px_#22D3EE]"
                    : "bg-violet-500 border-slate-950 shadow-[0_0_14px_#8B5CF6]"
                }`}
              />

              <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-violet-400/25 hover:border-cyan-400/45 transition-colors space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-cyan-300 mb-1">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>{exp.current ? "Recent Internship" : "Internship / Training"}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-50">
                      {exp.role}
                    </h3>
                    <p className="font-body text-sm sm:text-base text-violet-200 font-medium mt-0.5">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-slate-300">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-cyan-400/30 text-cyan-200">
                      <Calendar className="w-3 h-3" />
                      {exp.period}
                    </span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <MapPin className="w-3 h-3 text-violet-400" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="space-y-2 text-sm sm:text-base text-slate-300">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-[#040714]/75 border border-violet-400/25 text-xs font-mono text-slate-200"
                    >
                      {tech}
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
