"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Github, Sparkles } from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function TiltProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 22, stiffness: 200, mass: 0.25 };
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [7, -7]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-7, 7]),
    springConfig
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setSpotlight({ x: px * 100, y: py * 100, active: true });

    if (!reducedMotion) {
      mouseX.set(px - 0.5);
      mouseY.set(py - 0.5);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      className={project.featured ? "lg:col-span-2" : "lg:col-span-1"}
      style={{ perspective: "1200px" }}
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={reducedMotion ? false : { opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: index * 0.08 }}
        style={{
          rotateX: reducedMotion ? 0 : rotateX,
          rotateY: reducedMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative h-full rounded-3xl p-7 sm:p-9 glass-panel transition-colors duration-300 overflow-hidden ${
          project.featured
            ? "border-cyan-400/45 shadow-[0_24px_64px_-16px_rgba(34,211,238,0.22)]"
            : "border-violet-400/25 hover:border-cyan-400/45"
        }`}
      >
        {/* Dynamic cursor glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(480px circle at ${spotlight.x}% ${spotlight.y}%, rgba(34, 211, 238, 0.12), rgba(139, 92, 246, 0.06) 45%, transparent 75%)`,
          }}
        />

        <div className="relative z-10 flex flex-col h-full justify-between space-y-6">
          <div className="space-y-4">
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-cyan-300 px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-400/30">
                  {project.index}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-violet-200">
                  {project.category}
                </span>
              </div>

              {project.featured && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-violet-600/35 to-cyan-500/35 border border-cyan-300/45 text-[11px] font-mono uppercase tracking-[0.14em] text-cyan-100">
                  <Sparkles className="w-3 h-3 text-cyan-300" />
                  Featured Project
                </span>
              )}
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
              {project.title}
            </h3>

            <p className="font-body text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
              {project.description}
            </p>

            {project.highlights && project.highlights.length > 0 && (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-sm font-body text-slate-200/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-4 pt-2 border-t border-slate-700/45">
            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-[#040714]/75 border border-violet-400/30 text-xs font-mono text-violet-100"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links rendered only when real URLs exist */}
            {(project.githubUrl || project.liveUrl) && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-xs font-mono text-cyan-200 hover:bg-cyan-400/25 transition-colors"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-pill text-xs font-mono text-slate-200 hover:text-cyan-300 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function Projects() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      aria-label="Featured Projects"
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
              Selected Engineering Work
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-50">
            Featured <span className="text-gradient-electric">Projects</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {portfolioData.projects.map((project, idx) => (
            <TiltProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
