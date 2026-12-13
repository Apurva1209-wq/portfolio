"use client";

import React, { useEffect, useState } from "react";
import { useLenis } from "@/hooks/useLenis";
import { motion } from "framer-motion";

const sections = [
  { num: "01", label: "Hero", id: "hero" },
  { num: "02", label: "About", id: "about" },
  { num: "03", label: "Skills", id: "skills" },
  { num: "04", label: "Experience", id: "experience" },
  { num: "05", label: "Projects", id: "projects" },
  { num: "06", label: "Education", id: "education" },
  { num: "07", label: "Achievements", id: "achievements" },
  { num: "08", label: "Contact", id: "contact" },
];

export function VerticalProgress() {
  const { scrollTo, subscribeScrollProgress } = useLenis();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    return subscribeScrollProgress(setScrollProgress);
  }, [subscribeScrollProgress]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <aside
      aria-label="Section Navigation"
      className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-4 pointer-events-none select-none"
    >
      {/* Background tracking line */}
      <div className="relative w-[1px] h-48 bg-border pointer-events-auto">
        <motion.div
          className="absolute top-0 left-0 w-full bg-peach origin-top"
          style={{ height: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Section numbers list */}
      <nav className="flex flex-col items-center gap-2 pointer-events-auto">
        {sections.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => scrollTo(`#${sec.id}`)}
              className="group relative flex items-center justify-center p-1 focus:outline-none"
              aria-label={`Jump to section ${sec.label}`}
            >
              <span
                className={`font-mono text-[10px] tracking-widest transition-colors duration-200 ${
                  isActive ? "text-peach font-semibold scale-110" : "text-muted/60 hover:text-text"
                }`}
              >
                {sec.num}
              </span>
              <span className="absolute right-7 px-2 py-0.5 rounded bg-surface border border-border text-[10px] font-mono text-text opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap shadow-lg">
                {sec.label}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
