"use client";

import React from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SectionTitleProps {
  number: string;
  tag: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionTitle({
  number,
  tag,
  title,
  subtitle,
  align = "left",
}: SectionTitleProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={`mb-12 md:mb-16 ${
        align === "center" ? "text-center mx-auto" : "text-left"
      }`}
    >
      {/* Category tag & section number */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`flex items-center gap-3 mb-4 text-xs font-mono uppercase tracking-widest text-muted ${
          align === "center" ? "justify-center" : "justify-start"
        }`}
      >
        <span className="text-peach font-semibold">{number}</span>
        <span className="w-1.5 h-1.5 rounded-full bg-peach/50" />
        <span>{tag}</span>
      </motion.div>

      {/* Main masked line-by-line heading */}
      <div className="overflow-hidden">
        <motion.h2
          initial={reducedMotion ? false : { y: "100%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text leading-[1.1]"
        >
          {title}
        </motion.h2>
      </div>

      {/* Subtitle if present */}
      {subtitle && (
        <div className="overflow-hidden mt-3 max-w-2xl">
          <motion.p
            initial={reducedMotion ? false : { y: "100%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-muted text-base md:text-lg font-light leading-relaxed"
          >
            {subtitle}
          </motion.p>
        </div>
      )}
    </div>
  );
}
