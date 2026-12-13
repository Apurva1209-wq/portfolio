"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Objective() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const quoteParts = [
    { text: "I aspire to become a ", italic: false },
    { text: "skilled Software Engineer ", italic: true, highlight: true },
    { text: "by developing ", italic: false },
    { text: "innovative, scalable, and impactful ", italic: true, highlight: true },
    { text: "software applications. I am interested in opportunities where I can apply my full-stack development knowledge, collaborate with experienced professionals, solve real-world technical challenges, and continuously grow as a developer.", italic: false },
  ];

  return (
    <section
      ref={containerRef}
      className="py-24 sm:py-32 px-6 sm:px-10 max-w-content mx-auto bg-paper text-ink border-t border-border"
    >
      <div className="font-mono text-xs uppercase tracking-[0.25em] text-coral font-semibold mb-8">
        [ Statement of Purpose // Career Objective ]
      </div>

      <div className="max-w-5xl">
        <blockquote className="font-display text-3xl sm:text-5xl md:text-6xl text-ink leading-[1.2] tracking-tight">
          &ldquo;
          {quoteParts.map((part, pIdx) => (
            <span
              key={pIdx}
              className={`${
                part.italic ? "italic text-coral" : ""
              } ${part.highlight ? "font-semibold" : "font-normal"}`}
            >
              {part.text}
            </span>
          ))}
          &rdquo;
        </blockquote>

        <div className="mt-8 pt-6 border-t border-border flex items-center justify-between font-mono text-xs text-muted">
          <span className="text-ink font-semibold uppercase tracking-wider">
            — Apurva Patil
          </span>
          <span>Full Stack Developer • Navi Mumbai</span>
        </div>
      </div>
    </section>
  );
}
