"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ArrowUpRight } from "lucide-react";

function ScrubbedWord({
  children,
  progress,
  range,
}: {
  children: string;
  progress: any;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block mr-2 sm:mr-3 my-0.5">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 0.8", "end 0.35"],
  });

  const statement =
    "I am a passionate Full Stack Developer and MCA student with a strong interest in software development and modern web technologies.";
  const words = statement.split(" ");

  const ledgerRows = [
    { label: "Currently", value: "MCA Student — Expected July 2027 (CGPA 9.59)" },
    { label: "Based in", value: "Navi Mumbai, Maharashtra, India" },
    { label: "Core Stack", value: "ASP.NET Core 8, C#, React.js, Next.js, Node.js, MongoDB" },
    { label: "Emerging Tech", value: "Generative AI, Three.js, AI API Integration" },
    { label: "Background", value: "BCA Graduated 2025 (KCES's IMR)" },
    { label: "Honors", value: "1st Prize – AI-based Agriculture Project" },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Section"
      className="py-24 sm:py-32 px-6 sm:px-10 max-w-content mx-auto bg-paper text-ink"
    >
      {/* 12-Column Asymmetric Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Huge Section Number "01" & Title + Tilted Photo Sticker */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-12">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-coral font-semibold mb-2">
              Folio Section // 01
            </div>
            <h2 className="font-display section-title text-ink font-normal tracking-tight">
              About
            </h2>
          </div>

          {/* Secondary Photo with Tape Corner & Slight Tilt */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, rotate: -2, y: 20 }}
            whileInView={{ opacity: 1, rotate: 2, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="relative w-56 sm:w-64 aspect-[4/5] p-3 bg-surface border border-border shadow-elevated rounded-xl self-start"
          >
            {/* Washi Tape Accent */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-paper-2/90 border border-border/60 -rotate-3 z-20 shadow-sm" />

            <div className="w-full h-full relative rounded-lg overflow-hidden bg-paper-2">
              <Image
                src="/images/apurva-profile.jpg"
                alt="Apurva Patil Portrait"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                sizes="260px"
              />
            </div>

            {/* Sticker Caption */}
            <div className="mt-2 text-center font-mono text-[10px] text-muted tracking-wider uppercase">
              Apurva Patil • Navi Mumbai
            </div>
          </motion.div>
        </div>

        {/* Right Column: Scrubbed Headline Statement + Editorial Paragraphs + Ledger */}
        <div className="lg:col-span-8 space-y-12">
          {/* Scrubbed Big Serif Statement (28-36px) */}
          <div ref={textRef}>
            <p className="font-display text-2xl sm:text-3xl md:text-4xl text-ink leading-[1.35] select-none">
              {reducedMotion
                ? statement
                : words.map((word, i) => {
                    const start = i / words.length;
                    const end = start + 1 / words.length;
                    return (
                      <ScrubbedWord
                        key={i}
                        progress={scrollYProgress}
                        range={[start, end]}
                      >
                        {word}
                      </ScrubbedWord>
                    );
                  })}
            </p>
          </div>

          {/* Secondary Editorial Paragraphs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-base text-ink/85 leading-relaxed font-normal">
            <p>
              I have practical experience developing web applications using ASP.NET Core 8, C#, React.js, Next.js, Node.js, Express.js, and MongoDB. My work spans architecting responsive user interfaces, building robust RESTful APIs, implementing authentication systems, and database engineering on live applications.
            </p>
            <p>
              I am especially intrigued by Artificial Intelligence, Generative AI workflows, and interactive 3D web experiences. I continuously explore modern tools and polish my craft to build intuitive, scalable, and impactful software products.
            </p>
          </div>

          {/* "At a glance" Ledger Rows with Line-Draw Reveal */}
          <div className="pt-8 border-t border-border">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-coral font-semibold mb-6">
              [ At A Glance Ledger ]
            </div>

            <div className="divide-y divide-border">
              {ledgerRows.map((row, idx) => (
                <motion.div
                  key={idx}
                  initial={reducedMotion ? false : { opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 hover:bg-paper-2/40 px-2 rounded transition-colors"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-muted font-medium sm:w-1/3">
                    {row.label}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-ink sm:w-2/3">
                    {row.value}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
