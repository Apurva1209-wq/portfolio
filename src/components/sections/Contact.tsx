"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Contact() {
  const reducedMotion = useReducedMotion();
  const { contact, name, availability } = portfolioData.profile;

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const params = new URLSearchParams();
    formData.forEach((value, key) => {
      params.append(key, String(value));
    });

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg(
          "Form submission returned an error. On Netlify this endpoint activates automatically after deploy, or you can email me directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg(
        "Unable to reach the form endpoint right now. Please email patilapurva1209@gmail.com directly."
      );
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative pt-16 pb-20 sm:pt-24 sm:pb-28 px-5 sm:px-8"
    >
      <div className="max-w-content mx-auto space-y-12">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-8 bg-gradient-to-r from-violet-400 to-cyan-400" />
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-300">
              Get In Touch
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-50">
            Let&apos;s <span className="text-gradient-electric">Connect</span>
          </h2>
          <p className="font-body text-sm sm:text-base text-slate-300 max-w-2xl">
            {contact.subheading}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Channels (No Phone Number) */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-violet-400/25 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/35 text-xs font-mono text-cyan-200">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>{availability}</span>
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#040714]/70 border border-slate-700/50 hover:border-cyan-400/50 transition-colors"
                >
                  <Mail className="w-5 h-5 text-cyan-400 shrink-0" />
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Email
                    </div>
                    <div className="font-body text-sm text-slate-100 truncate">
                      {contact.email}
                    </div>
                  </div>
                </a>

                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#040714]/70 border border-slate-700/50 hover:border-cyan-400/50 transition-colors"
                >
                  <Linkedin className="w-5 h-5 text-violet-400 shrink-0" />
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      LinkedIn
                    </div>
                    <div className="font-body text-sm text-slate-100 truncate">
                      linkedin.com/in/apurva-patil-147935289
                    </div>
                  </div>
                </a>

                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#040714]/70 border border-slate-700/50 hover:border-cyan-400/50 transition-colors"
                >
                  <Github className="w-5 h-5 text-cyan-400 shrink-0" />
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      GitHub
                    </div>
                    <div className="font-body text-sm text-slate-100 truncate">
                      github.com/Apurva1209-wq
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#040714]/70 border border-slate-700/50">
                  <MapPin className="w-5 h-5 text-violet-400 shrink-0" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Location
                    </div>
                    <div className="font-body text-sm text-slate-100">
                      {contact.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Netlify Forms Contact Form */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="glass-panel rounded-3xl p-7 sm:p-9 border border-cyan-400/25 space-y-5"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Do not fill this out if you are human:{" "}
                  <input name="bot-field" />
                </label>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-[#040714]/80 border border-slate-700/70 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#040714]/80 border border-slate-700/70 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs uppercase tracking-wider text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder=".NET Developer Role / Project Collaboration"
                  className="w-full px-4 py-3 rounded-xl bg-[#040714]/80 border border-slate-700/70 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Share details about the opportunity or project..."
                  className="w-full px-4 py-3 rounded-xl bg-[#040714]/80 border border-slate-700/70 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition-colors resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <MagneticButton
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-display text-sm font-semibold tracking-wide shadow-glow-violet hover:shadow-glow-cyan transition-all disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </span>
                </MagneticButton>

                {status === "success" && (
                  <p
                    role="status"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-cyan-300"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Message received! Thank you for reaching out.</span>
                  </p>
                )}

                {status === "error" && (
                  <p role="alert" className="text-xs font-mono text-amber-300 max-w-md">
                    {errorMsg}
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-400">
          <span>
            {name} • {portfolioData.profile.location}
          </span>
          <span>Built with Next.js, React Three Fiber &amp; GSAP</span>
        </footer>
      </div>
    </section>
  );
}
