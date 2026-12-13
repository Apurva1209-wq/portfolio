"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FloatingPhotoFrame } from "@/components/ui/FloatingPhotoFrame";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Hero() {
  const reducedMotion = useReducedMotion();
  const { profile } = portfolioData;
  const nameParts = profile.name.split(" ");
  const firstTwo = nameParts.slice(0, 2).join(" ");
  const lastName = nameParts.slice(2).join(" ");

  const reveal = (delay: number) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: reducedMotion
      ? { duration: 0 }
      : { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  });

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative min-h-[96svh] flex items-center pt-10 pb-14 sm:pt-14 sm:pb-20 px-5 sm:px-8 overflow-hidden"
    >
      {/* Subtle readability scrim behind text without muting the 3D space */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#040714]/75 via-[#040714]/45 to-transparent -z-0"
      />

      <div className="relative z-10 max-w-content mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Floating 3D Photo Frame with Glowing Rings */}
        <motion.div
          {...reveal(0.1)}
          className="lg:col-span-5 flex justify-center lg:justify-start order-1"
        >
          <FloatingPhotoFrame />
        </motion.div>

        {/* Right: Name, Title, Location, Download Resume & Social Links */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5 order-2">
          <motion.div
            {...reveal(0.18)}
            className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 px-3.5 py-1.5 rounded-full glass-pill text-xs font-mono text-cyan-200"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22D3EE]" />
            <span>{profile.availability}</span>
            <span className="text-slate-500">•</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              {profile.location}
            </span>
          </motion.div>

          <motion.div {...reveal(0.26)} className="space-y-3">
            <h1 className="font-display text-4xl sm:text-6xl xl:text-[4.5rem] font-bold tracking-tight leading-[1.03] text-slate-50">
              {firstTwo}{" "}
              {lastName && (
                <span className="text-gradient-electric">{lastName}</span>
              )}
            </h1>

            <p className="font-mono text-xs sm:text-sm lg:text-base tracking-[0.06em] text-cyan-300 font-medium">
              {profile.role}
            </p>
          </motion.div>

          <motion.div
            {...reveal(0.36)}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1"
          >
            <MagneticButton
              href={profile.resume.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-display text-sm font-semibold tracking-wide shadow-glow-violet hover:shadow-glow-cyan transition-all duration-300"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </MagneticButton>

            <a
              href={`mailto:${profile.contact.email}`}
              aria-label="Email Apurva Sunil Patil"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full glass-panel text-xs sm:text-sm font-mono text-slate-200 hover:text-cyan-300 hover:border-cyan-400/50 transition-colors"
            >
              <Mail className="w-4 h-4 text-violet-400 shrink-0" />
              <span>{profile.contact.email}</span>
            </a>
          </motion.div>

          <motion.div
            {...reveal(0.46)}
            className="flex items-center justify-center lg:justify-start gap-3 pt-1"
          >
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill text-xs font-mono text-slate-200 hover:text-cyan-300 hover:border-cyan-400/60 transition-colors"
            >
              <Github className="w-4 h-4 text-cyan-400" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill text-xs font-mono text-slate-200 hover:text-cyan-300 hover:border-cyan-400/60 transition-colors"
            >
              <Linkedin className="w-4 h-4 text-violet-400" />
              <span>LinkedIn</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
