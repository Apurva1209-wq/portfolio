"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { profileData } from "@/data/profile";
import { EditorialAvatar } from "@/components/ui/EditorialAvatar";
import { CircularBadge } from "@/components/ui/CircularBadge";
import { LiveClock } from "@/components/ui/LiveClock";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useLenis } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import {
  ArrowDown,
  Download,
  ArrowRight,
  Mail,
  Github,
  Linkedin,
  Code2,
  Sparkles,
} from "lucide-react";

// Lazy-loaded 3D focal object
const HeroObject3D = dynamic(() => import("@/components/three/HeroObject3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-56 h-56 rounded-full bg-peach/25 blur-3xl animate-pulse" />
    </div>
  ),
});

const marqueeItems = [
  "ASP.NET Core",
  "React.js",
  "Next.js",
  "Node.js",
  "MongoDB",
  "MySQL",
  "Three.js",
  "Generative AI",
];

export function Hero() {
  const { scrollTo } = useLenis();
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 1023px)");

  // Staggered masked reveal variants
  const lineReveal = {
    hidden: { y: "105%", opacity: 0 },
    visible: (i: number) => ({
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.75,
        delay: 0.25 + i * 0.12,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-label="Hero Section"
      className="relative w-full lg:h-[100svh] lg:min-h-[700px] lg:max-h-[100svh] flex flex-col justify-between pt-20 pb-4 overflow-hidden bg-paper text-ink"
    >
      {/* Background Decorative Layer */}
      <div className="absolute inset-0 pointer-events-none select-none -z-10 overflow-hidden">
        {/* Soft Peach Radial Glows */}
        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-peach-soft/45 blur-[120px]" />
        <div className="absolute top-1/3 right-0 w-[550px] h-[550px] rounded-full bg-peach/20 blur-[140px]" />

        {/* Faint Vertical Grid Lines Fading Out */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #14110F 1px, transparent 1px)",
            backgroundSize: "clamp(60px, 8vw, 120px) 100%",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 50%, #000 60%, transparent 100%)",
          }}
        />

        {/* Huge Outlined "AP" Watermark Behind Right Column (4% opacity) */}
        <div className="hidden lg:block absolute right-4 top-1/2 -translate-y-1/2 font-display text-[26vw] font-bold text-ink/[0.035] leading-none select-none tracking-tighter">
          AP
        </div>
      </div>

      {/* Sub-Header Status Row: Left Availability, Right Live IST Clock */}
      <div className="max-w-content mx-auto px-6 sm:px-10 w-full flex items-center justify-between mb-3 shrink-0">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-muted"
        >
          <span className="w-2 h-2 rounded-full bg-coral animate-ping" />
          <span className="text-ink font-medium">Available for opportunities</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <LiveClock />
        </motion.div>
      </div>

      {/* Main 12-Column Grid (Fits 100svh on Desktop) */}
      <div className="max-w-content mx-auto px-6 sm:px-10 w-full my-auto shrink-1 py-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* MOBILE/TABLET STACK ORDER: Visual Photo & 3D first on small screens */}
          {isMobile && (
            <div className="lg:hidden flex flex-col items-center justify-center relative w-full pt-2 pb-4">
              <div className="relative w-64 aspect-[3/4] max-h-[340px]">
                {/* Static Peach Gradient blob companion for mobile */}
                <div className="absolute -right-8 -bottom-6 w-44 h-44 rounded-full bg-gradient-to-tr from-coral to-peach/40 blur-2xl -z-10 opacity-70" />
                <EditorialAvatar priority className="w-full h-full shadow-offset" />
                <div className="absolute -bottom-4 -left-4 z-20">
                  <CircularBadge text="OPEN TO WORK • FULL STACK DEV • " />
                </div>
              </div>
            </div>
          )}

          {/* LEFT COLUMN: Columns 1-7 (Desktop) */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-3.5 sm:space-y-4">
            {/* Small Eyebrow: Short peach line + "Full Stack Developer" */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex items-center gap-2.5 text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-coral font-medium"
            >
              <span className="w-6 h-[2px] bg-coral inline-block" />
              <span>Full Stack Developer</span>
            </motion.div>

            {/* Giant Two-Line Name in Instrument Serif: "Apurva" Line 1, "*Patil*" Line 2 (Fully visible, never covered) */}
            <div className="space-y-0 tracking-tight leading-[0.88]">
              <div className="overflow-hidden">
                <motion.h1
                  custom={0}
                  initial="hidden"
                  animate="visible"
                  variants={lineReveal}
                  className="font-display text-[clamp(3.8rem,9.5vw,8.5rem)] font-normal text-ink select-none"
                >
                  Apurva
                </motion.h1>
              </div>
              <div className="overflow-hidden -mt-2 sm:-mt-4">
                <motion.div
                  custom={1}
                  initial="hidden"
                  animate="visible"
                  variants={lineReveal}
                  className="font-display italic text-[clamp(3.8rem,9.5vw,8.5rem)] font-normal text-coral select-none"
                >
                  Patil
                </motion.div>
              </div>
            </div>

            {/* One-Line Tagline (20px Sans) */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="font-body text-lg sm:text-[20px] font-medium text-ink tracking-tight leading-snug"
            >
              Building modern, scalable, user-friendly web applications.
            </motion.p>

            {/* Intro Paragraph (Existing Text, Max 52ch, 17px Muted Ink) */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="font-body text-[15px] sm:text-[17px] text-muted-light max-w-[52ch] leading-relaxed font-normal"
            >
              {profileData.intro}
            </motion.p>

            {/* CTA Row (Magnetic Hover on Pills) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MagneticButton
                onClick={() => scrollTo("#projects")}
                className="interactive-hover px-6 sm:px-7 py-3 rounded-full bg-ink text-paper font-mono text-xs uppercase tracking-wider hover:bg-coral hover:text-ink transition-all duration-300 shadow-md active:scale-95 flex items-center gap-2"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo("#contact")}
                className="interactive-hover px-6 sm:px-7 py-3 rounded-full border border-ink/30 bg-transparent text-ink font-mono text-xs uppercase tracking-wider hover:border-ink hover:bg-paper-2 transition-all duration-300 active:scale-95 flex items-center gap-2"
              >
                <span>Contact Me</span>
                <Mail className="w-3.5 h-3.5 text-coral" />
              </MagneticButton>

              <a
                href={profileData.resume.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono uppercase tracking-wider text-muted hover:text-ink underline underline-offset-4 flex items-center gap-1.5 transition-colors py-2 px-1"
              >
                <Download className="w-3.5 h-3.5 text-coral" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Social Row: GitHub, LinkedIn, Email as Small Circular Buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.75 }}
              className="flex items-center gap-2.5 pt-2"
            >
              <a
                href={profileData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-8 h-8 rounded-full border border-border bg-paper hover:border-coral hover:text-coral flex items-center justify-center text-ink transition-colors shadow-sm"
              >
                <Github className="w-3.5 h-3.5" />
              </a>

              <a
                href={profileData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-8 h-8 rounded-full border border-border bg-paper hover:border-coral hover:text-coral flex items-center justify-center text-ink transition-colors shadow-sm"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>

              <a
                href={`mailto:${profileData.contact.email}`}
                aria-label="Email Apurva Patil"
                className="w-8 h-8 rounded-full border border-border bg-paper hover:border-coral hover:text-coral flex items-center justify-center text-ink transition-colors shadow-sm"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Columns 8-12 (Desktop Composed Visual Stack) */}
          <div className="hidden lg:flex lg:col-span-5 relative items-center justify-center">
            {/* Visual Container */}
            <div className="relative w-full max-w-[420px] aspect-[3/4] flex items-center justify-center overflow-visible">
              {/* 3D Glossy Peach Object: sits behind & slightly lower-right of portrait */}
              <div className="absolute -bottom-10 -right-12 w-[340px] h-[340px] z-0 pointer-events-auto overflow-visible">
                <HeroObject3D />
              </div>

              {/* Portrait in Arch Frame (~360x480, full color, slight float, subtle cursor tilt) */}
              <motion.div
                initial={reducedMotion ? false : { clipPath: "inset(100% 0 0 0 round 9999px 9999px 24px 24px)", opacity: 0 }}
                animate={{ clipPath: "inset(0% 0 0 0 round 9999px 9999px 24px 24px)", opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 w-[300px] xl:w-[340px] aspect-[3/4] my-auto"
              >
                <EditorialAvatar priority className="w-full h-full" />

                {/* Rotating Circular Sticker overlapping bottom-left corner */}
                <div className="absolute -bottom-7 -left-7 z-20 pointer-events-auto">
                  <CircularBadge text="OPEN TO WORK • FULL STACK DEV • " />
                </div>
              </motion.div>

              {/* Floating Glass Chip 1: Top-Right (ASP.NET Core 8) */}
              <motion.div
                animate={reducedMotion ? {} : { y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-3 -right-2 z-20 px-3 py-1.5 rounded-xl border border-border/80 bg-paper/90 backdrop-blur-md shadow-soft flex items-center gap-1.5 text-xs font-sans font-medium text-ink select-none"
              >
                <Code2 className="w-3.5 h-3.5 text-coral" />
                <span>ASP.NET Core 8</span>
              </motion.div>

              {/* Floating Glass Chip 2: Right-Center (React / Next.js) */}
              <motion.div
                animate={reducedMotion ? {} : { y: [0, 6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-1/2 -right-8 z-20 px-3 py-1.5 rounded-xl border border-border/80 bg-paper/90 backdrop-blur-md shadow-soft flex items-center gap-1.5 text-xs font-sans font-medium text-ink select-none"
              >
                <Sparkles className="w-3.5 h-3.5 text-coral" />
                <span>React / Next.js</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM STRIP: Thin Skills Marquee + Small "Scroll" Cue (Inside first viewport) */}
      <div className="w-full shrink-0 border-t border-border bg-paper-2/70 select-none py-2.5">
        <div className="max-w-content mx-auto px-6 sm:px-10 flex items-center justify-between gap-6">
          {/* Marquee */}
          <div className="overflow-hidden flex whitespace-nowrap w-full">
            <motion.div
              animate={reducedMotion ? {} : { x: ["0%", "-50%"] }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              className="flex items-center gap-8 font-display text-base sm:text-lg italic text-ink/85 shrink-0"
            >
              {[...marqueeItems, ...marqueeItems].map((skill, idx) => (
                <span key={idx} className="flex items-center gap-8">
                  <span>{skill}</span>
                  <span className="text-coral text-xs not-italic">✦</span>
                </span>
              ))}
            </motion.div>
          </div>

          {/* Small Scroll Cue with animated line */}
          <button
            onClick={() => scrollTo("#about")}
            className="hidden sm:flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider text-muted hover:text-coral transition-colors shrink-0 focus:outline-none"
          >
            <span>Scroll</span>
            <div className="w-4 h-7 rounded-full border border-border flex items-start justify-center p-1">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="w-1 h-1.5 rounded-full bg-coral"
              />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
