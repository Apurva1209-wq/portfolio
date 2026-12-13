"use client";

import React, { useEffect, useState } from "react";
import { useLenis } from "@/hooks/useLenis";
import { ThemeToggle } from "./ThemeToggle";
import { profileData } from "@/data/profile";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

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
  const { scrollTo, scrollProgress } = useLenis();
  const [activeSection, setActiveSection] = useState("hero");
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOverInk, setIsOverInk] = useState(false);
  const { scrollY } = useScroll();

  // Hide on scroll down, show on scroll up
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 180 && !mobileMenuOpen) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    const handleScroll = () => {
      // Check if current scroll position intersects with dark ink sections
      const inkElements = [
        document.getElementById("projects"),
        document.getElementById("contact"),
      ].filter(Boolean) as HTMLElement[];

      const currentScroll = window.scrollY + 80;
      let overDark = false;

      for (const el of inkElements) {
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (currentScroll >= top && currentScroll <= bottom) {
          overDark = true;
          break;
        }
      }
      setIsOverInk(overDark);

      // Section scroll spy
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].id);
        if (el && el.offsetTop <= window.scrollY + 180) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    scrollTo(`#${id}`, { offset: -50 });
    setActiveSection(id);
  };

  return (
    <>
      {/* Top Thin Peach Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[100] bg-transparent pointer-events-none">
        <motion.div
          className="h-full bg-coral origin-left"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Slim Top Bar */}
      <motion.header
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: -80, opacity: 0 },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 inset-x-0 z-50 py-3.5 transition-colors duration-300 ${
          isOverInk ? "text-paper" : "text-ink"
        }`}
      >
        <div className="max-w-content mx-auto px-6 sm:px-10 flex items-center justify-between">
          {/* Logo "AP." */}
          <button
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-1.5 group text-left focus:outline-none"
            aria-label="Apurva Patil Home"
          >
            <span className="font-display text-2xl font-bold tracking-tight group-hover:text-coral transition-colors">
              AP.
            </span>
          </button>

          {/* Centered Nav Links in Normal Sans-Serif 14px */}
          <nav className="hidden lg:flex items-center gap-6 font-body text-[14px] font-normal tracking-normal">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative py-1 transition-colors duration-200 ${
                    isActive
                      ? isOverInk
                        ? "text-peach font-medium"
                        : "text-ink font-semibold"
                      : isOverInk
                      ? "text-paper/70 hover:text-paper"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-coral"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: ThemeToggle + Resume Button */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            <a
              href={profileData.resume.viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider px-3.5 py-1.5 rounded-full border transition-all ${
                isOverInk
                  ? "border-paper/30 text-paper hover:bg-paper hover:text-ink"
                  : "border-ink/20 text-ink hover:bg-ink hover:text-paper"
              }`}
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-Screen Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at top right)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at top right)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at top right)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-ink text-paper p-8 flex flex-col justify-between lg:hidden"
          >
            <div className="flex justify-between items-center pt-2">
              <span className="font-display text-2xl italic text-peach">AP.</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-paper hover:text-peach"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-4 my-auto">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                  onClick={() => handleNavClick(link.id)}
                  className="font-display text-4xl sm:text-5xl text-left hover:text-peach transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-muted">0{idx + 1}</span>
                </motion.button>
              ))}
            </nav>

            <div className="pt-6 border-t border-paper/10 flex justify-between items-center text-xs font-mono">
              <a
                href={profileData.resume.viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-peach underline font-semibold"
              >
                View Resume (PDF)
              </a>
              <span className="text-muted">Apurva Patil • 2026</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
