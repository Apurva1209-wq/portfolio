"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useLenis } from "@/hooks/useLenis";
import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { label: "Home", id: "hero" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

export function Navbar() {
  const { scrollTo, subscribeScrollProgress } = useLenis();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    return subscribeScrollProgress(setScrollProgress);
  }, [subscribeScrollProgress]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].id);
        if (el && el.offsetTop <= window.scrollY + 200) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const targetEl = document.getElementById(id);
    if (targetEl) {
      scrollTo(`#${id}`, { offset: -64 });
      setActiveSection(id);
    } else {
      scrollTo("#journey-preview", { offset: -64 });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[100] bg-slate-900/60 pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400 transition-[width] duration-75"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Sticky Glassmorphic Navbar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-[#040714]/80 backdrop-blur-xl border-b border-violet-500/20 shadow-[0_8px_32px_rgba(2,5,18,0.65)]"
            : "py-4 bg-transparent"
        }`}
      >
        <div className="max-w-content mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Monogram */}
          <button
            type="button"
            onClick={() => handleNavClick("hero")}
            aria-label={`${portfolioData.profile.name} Home`}
            className="flex items-center gap-2.5 group text-left"
          >
            <span className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center font-display text-sm font-bold tracking-wider text-gradient-electric group-hover:border-cyan-400/60 transition-colors">
              {portfolioData.profile.initials}
            </span>
            <span className="hidden sm:inline font-display text-sm font-semibold tracking-wide text-slate-100 group-hover:text-cyan-300 transition-colors">
              {portfolioData.profile.name}
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 px-2 py-1 rounded-full glass-pill"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-slate-300 hover:text-cyan-300"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600/50 to-cyan-500/40 border border-cyan-400/30 -z-10"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <a
              href={portfolioData.profile.resume.localUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider text-cyan-200 border border-cyan-400/35 bg-cyan-500/10 hover:bg-cyan-400/20 hover:border-cyan-300 transition-all"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-xl glass-pill text-slate-100 hover:text-cyan-300 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-[#040714]/95 backdrop-blur-2xl pt-24 pb-8 px-6 flex flex-col justify-between lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3 my-auto">
              {navLinks.map((link, idx) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className="flex items-center justify-between py-3 px-4 rounded-2xl glass-panel text-left hover:border-cyan-400/40 transition-colors"
                >
                  <span className="font-display text-2xl font-semibold text-slate-100">
                    {link.label}
                  </span>
                  <span className="font-mono text-xs text-cyan-300">
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </nav>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <a
                href={portfolioData.profile.resume.localUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-300 underline underline-offset-4"
              >
                Download Resume (PDF)
              </a>
              <span>{portfolioData.profile.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
