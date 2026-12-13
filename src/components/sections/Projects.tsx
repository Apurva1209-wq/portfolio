"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useSpring, useMotionValue } from "framer-motion";
import { projects, Project } from "@/data/projects";
import { ProjectMiniScene } from "@/components/three/ProjectMiniScene";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ArrowUpRight, Github, ExternalLink, X, Sparkles, CheckCircle2 } from "lucide-react";

export function Projects() {
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  // Floating preview coordinates following mouse with inertia
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  const springConfig = { damping: 25, stiffness: 220, mass: 0.35 };
  const floatX = useSpring(mouseX, springConfig);
  const floatY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const previewImages: Record<string, string> = {
    lexmanage: "/projects/lexmanage.svg",
    intellistem: "/projects/intellistem.svg",
    "shri-balaji-agency": "/projects/shribalaji.svg",
    "pdf-ai-chatbot": "/projects/pdf-ai.svg",
    agniwach: "/projects/agniwach.svg",
  };

  return (
    <section
      id="projects"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      aria-label="Featured Projects Section"
      className="py-28 sm:py-36 bg-ink text-paper relative overflow-hidden section-ink"
    >
      <div className="max-w-content mx-auto px-6 sm:px-10 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16 border-b border-paper/15 pb-8">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-peach font-semibold mb-2">
              Folio Section // 04
            </div>
            <h2 className="font-display section-title text-paper font-normal tracking-tight">
              Selected Works
            </h2>
          </div>
          <div className="font-mono text-xs text-muted-dark uppercase tracking-widest text-right">
            [ 05 Curated Projects ]
          </div>
        </div>

        {/* Big Numbered Project Rows */}
        <div className="divide-y divide-paper/15 border-b border-paper/15">
          {projects.map((project, idx) => {
            const isHovered = hoveredProject?.id === project.id;
            const isAnyHovered = hoveredProject !== null;

            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredProject(project)}
                onMouseLeave={() => setHoveredProject(null)}
                onClick={() => setSelectedProject(project)}
                data-cursor="View"
                className={`py-8 sm:py-12 transition-all duration-300 cursor-pointer flex flex-col lg:flex-row lg:items-center justify-between gap-6 group ${
                  isAnyHovered && !isHovered ? "opacity-35" : "opacity-100"
                }`}
              >
                {/* Index + Title */}
                <div className="flex items-baseline gap-6 sm:gap-10">
                  <span className="font-mono text-sm sm:text-base text-muted-dark font-medium shrink-0">
                    [ 0{idx + 1} ]
                  </span>
                  <div className="transition-transform duration-300 group-hover:translate-x-3">
                    <h3 className="font-display text-3xl sm:text-5xl md:text-6xl text-paper group-hover:text-peach transition-colors tracking-tight">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-muted-dark max-w-xl line-clamp-2 font-normal">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Tech Chips + Arrow */}
                <div className="flex items-center gap-4 lg:self-center shrink-0">
                  <div className="hidden sm:flex flex-wrap gap-2 justify-end max-w-xs">
                    {project.technologies.slice(0, 3).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded border border-paper/20 bg-ink-2 text-xs font-mono text-paper/80"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 text-xs font-mono text-muted-dark">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="w-10 h-10 rounded-full border border-paper/20 group-hover:border-peach group-hover:bg-peach group-hover:text-ink flex items-center justify-center transition-all shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Preview Card that follows mouse with inertia (Desktop Only) */}
      {!reducedMotion && hoveredProject && (
        <motion.div
          style={{
            x: floatX,
            y: floatY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          className="fixed pointer-events-none z-30 hidden lg:block w-[340px] h-[220px] rounded-2xl overflow-hidden border border-peach/50 bg-ink-2 shadow-2xl"
        >
          {hoveredProject.isSpecial3D ? (
            <div className="w-full h-full relative">
              <ProjectMiniScene />
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-ink/80 text-[10px] font-mono text-peach">
                Live WebGL Preview
              </div>
            </div>
          ) : (
            <div className="w-full h-full relative">
              <Image
                src={previewImages[hoveredProject.id] || "/projects/lexmanage.svg"}
                alt={hoveredProject.title}
                fill
                className="object-cover"
                sizes="340px"
              />
            </div>
          )}
        </motion.div>
      )}

      {/* Full-Screen Case Study Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/90 backdrop-blur-xl overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl rounded-3xl bg-ink-2 border border-paper/20 p-6 sm:p-10 text-paper shadow-2xl my-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full border border-paper/20 hover:border-peach hover:text-peach transition-colors"
                aria-label="Close Case Study"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="mb-6">
                <span className="font-mono text-xs text-peach uppercase tracking-widest font-semibold block mb-2">
                  Project 0{selectedProject.index} // {selectedProject.category}
                </span>
                <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-paper">
                  {selectedProject.title}
                </h3>
              </div>

              {/* Preview Media */}
              <div className="w-full h-56 sm:h-72 rounded-2xl overflow-hidden border border-paper/15 relative mb-6 bg-ink">
                {selectedProject.isSpecial3D ? (
                  <ProjectMiniScene />
                ) : (
                  <Image
                    src={previewImages[selectedProject.id] || "/projects/lexmanage.svg"}
                    alt={selectedProject.title}
                    fill
                    className="object-cover"
                  />
                )}
              </div>

              {/* Description */}
              <p className="text-base sm:text-lg text-paper/90 leading-relaxed mb-6 font-normal">
                {selectedProject.description}
              </p>

              {/* Features If Available */}
              {selectedProject.features && (
                <div className="mb-6 bg-ink/50 p-4 rounded-xl border border-paper/10">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-peach font-semibold mb-3">
                    Architectural Highlights & Features:
                  </h4>
                  <ul className="space-y-2 text-sm font-mono text-paper/85">
                    {selectedProject.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-peach shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Tags */}
              <div className="mb-8">
                <h4 className="text-xs font-mono uppercase tracking-widest text-muted-dark mb-2.5">
                  Technology Stack:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.length > 0 ? (
                    selectedProject.technologies.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded border border-paper/20 bg-ink text-xs font-mono text-paper"
                      >
                        {t}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs font-mono text-muted-dark italic">
                      // Tech stack to be confirmed (TODO)
                    </span>
                  )}
                </div>
              </div>

              {/* Action Links */}
              <div className="pt-6 border-t border-paper/15 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-paper/30 text-xs font-mono uppercase tracking-wider hover:border-peach hover:text-peach transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                    {selectedProject.githubUrl === "#" && (
                      <span className="text-[10px] text-peach">(TODO)</span>
                    )}
                  </a>

                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-peach text-ink font-semibold text-xs font-mono uppercase tracking-wider hover:bg-coral transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                    {selectedProject.liveUrl === "#" && (
                      <span className="text-[10px] text-ink">(TODO)</span>
                    )}
                  </a>
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-xs font-mono uppercase tracking-wider text-muted-dark hover:text-paper"
                >
                  Close [Esc]
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
