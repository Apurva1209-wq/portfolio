"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useLenis } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Hero() {
  const { scrollTo } = useLenis();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const { profile } = portfolioData;
  const nameParts = profile.name.split(" ");
  const firstTwo = nameParts.slice(0, 2).join(" ");
  const lastName = nameParts.slice(2).join(" ");

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        y: -48,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const reveal = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Hero Introduction"
      className="relative min-h-[100svh] flex flex-col justify-between pt-20 pb-8 sm:pt-24 sm:pb-10 px-5 sm:px-8 overflow-hidden"
    >
      {/* Readability scrim: vertical fade on mobile, left-to-right fade on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:inset-y-0 lg:right-auto lg:w-[64%] bg-gradient-to-t from-[#040714]/95 via-[#040714]/75 to-[#040714]/15 lg:bg-gradient-to-r lg:from-[#040714]/90 lg:via-[#040714]/68 lg:to-transparent -z-0"
      />

      <div
        ref={contentRef}
        className="relative z-10 max-w-content mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
      >
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-5 sm:space-y-6 pt-40 sm:pt-44 lg:pt-0">
          {/* Availability & Location Badge */}
          <motion.div
            {...reveal(0.12)}
            className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-[11px] sm:text-xs font-mono text-cyan-200"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22D3EE]" />
            <span className="uppercase tracking-[0.14em]">{profile.availability}</span>
            <span className="text-slate-500">•</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <MapPin className="w-3 h-3 text-violet-400 shrink-0" />
              {profile.location}
            </span>
          </motion.div>

          {/* Main Name & Title */}
          <motion.div {...reveal(0.22)} className="space-y-3 sm:space-y-4">
            <h1 className="font-display text-[2.6rem] sm:text-6xl xl:text-[5rem] font-bold tracking-tight leading-[1.01] text-slate-50">
              {firstTwo}{" "}
              {lastName && (
                <span className="text-gradient-electric">{lastName}</span>
              )}
            </h1>

            <p className="font-mono text-xs sm:text-sm lg:text-base tracking-[0.06em] text-cyan-300 font-medium">
              {profile.role}
            </p>

            <p className="font-body text-base sm:text-lg lg:text-xl text-slate-200/90 max-w-[52ch] leading-relaxed">
              {profile.tagline}
            </p>
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            {...reveal(0.36)}
            className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1"
          >
            <MagneticButton
              onClick={() => scrollTo("#journey-preview", { offset: -64 })}
              className="group inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-display text-xs sm:text-sm font-semibold tracking-wide shadow-glow-violet hover:shadow-glow-cyan transition-all duration-300"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              href={profile.resume.localUrl}
              download="Apurva_Patil_Resume.pdf"
              className="group inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full glass-panel text-slate-100 font-display text-xs sm:text-sm font-semibold tracking-wide hover:border-cyan-400/60 hover:text-cyan-200 transition-all duration-300"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>

          {/* Social Links (No Phone Number) */}
          <motion.div {...reveal(0.46)} className="flex items-center gap-3 pt-1">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-10 h-10 rounded-full glass-pill flex items-center justify-center text-slate-200 hover:text-cyan-300 hover:border-cyan-400/60 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-10 h-10 rounded-full glass-pill flex items-center justify-center text-slate-200 hover:text-cyan-300 hover:border-cyan-400/60 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${profile.contact.email}`}
              aria-label="Email Apurva Sunil Patil"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full glass-pill text-xs font-mono text-slate-200 hover:text-cyan-300 hover:border-cyan-400/60 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-violet-400" />
              <span className="hidden sm:inline">{profile.contact.email}</span>
              <span className="sm:hidden">Email</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column Spacer for Desktop 3D Morphing Particle Sphere */}
        <div className="hidden lg:flex lg:col-span-5 items-end justify-end min-h-[420px] pointer-events-none">
          <motion.div
            {...reveal(0.66)}
            className="glass-pill px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-[0.2em] text-slate-300/90"
          >
            Move cursor to morph field
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-10 max-w-content mx-auto w-full flex items-center justify-between pt-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
          01 / Spatial Intro
        </span>

        <button
          type="button"
          onClick={() => scrollTo("#journey-preview", { offset: -64 })}
          className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-300 hover:text-cyan-300 transition-colors"
        >
          <span>Scroll to fly through</span>
          <span className="w-5 h-8 rounded-full border border-violet-400/40 flex items-start justify-center p-1">
            <motion.span
              animate={reducedMotion ? undefined : { y: [0, 10, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-2 rounded-full bg-cyan-400"
            />
          </span>
        </button>
      </div>
    </section>
  );
}
