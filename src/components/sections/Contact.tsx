"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { profileData } from "@/data/profile";
import { useLenis } from "@/hooks/useLenis";
import {
  ArrowUpRight,
  ArrowUp,
  Check,
  Send,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

// Subtle floating particle ring beside content
const ContactParticles = dynamic(
  () => import("@/components/three/ContactParticles"),
  { ssr: false }
);

const formSchema = z.object({
  name: z.string().min(2, "Please enter your name").max(100),
  email: z.string().email("Please provide a valid email address"),
  message: z.string().min(10, "Please share at least a few words").max(2000),
});

type FormValues = z.infer<typeof formSchema>;

export function Contact() {
  const { scrollTo } = useLenis();
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setStatusMessage({
          type: "success",
          text: result.message || "Message received! Apurva will respond promptly.",
        });
        reset();
      } else {
        setStatusMessage({
          type: "error",
          text: result.message || "Something went wrong. Please email directly.",
        });
      }
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network transmission error. Please reach out directly to patilapurva1209@gmail.com.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact Section"
      className="pt-28 pb-0 bg-ink text-paper section-ink relative overflow-hidden"
    >
      <div className="max-w-content mx-auto px-6 sm:px-10 relative z-10">
        {/* Section Number Header */}
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-peach font-semibold mb-4">
          Folio Section // 07
        </div>

        {/* Enormous Headline */}
        <h2 className="font-display section-title text-paper font-normal tracking-tight max-w-4xl leading-[1.05] mb-8">
          Let&apos;s build something <span className="italic text-peach">great</span> together.
        </h2>

        {/* Giant Underlined Email Link with Peach Sweep */}
        <div className="mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-dark block mb-2">
            Direct Inquiries:
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profileData.contact.email}`}
              onClick={copyEmail}
              data-cursor="Copy"
              className="group relative inline-block font-display text-3xl sm:text-5xl md:text-6xl text-paper hover:text-ink transition-colors duration-300 py-1"
            >
              <span className="relative z-10">{profileData.contact.email}</span>
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-peach group-hover:h-full group-hover:bg-peach transition-all duration-300 -z-0" />
            </a>

            {copied && (
              <span className="px-3 py-1 rounded bg-peach text-ink font-mono text-xs font-semibold flex items-center gap-1.5 animate-bounce">
                <Check className="w-3.5 h-3.5" />
                Copied to clipboard!
              </span>
            )}
          </div>
        </div>

        {/* 2-Column: Large Links Left + Slim Underline Form Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-24 border-b border-paper/15">
          {/* Left Column: Big Text Links */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-muted-dark block mb-4">
                Connect & Documents
              </span>
              <div className="space-y-4">
                <a
                  href={profileData.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between font-display text-2xl sm:text-3xl text-paper hover:text-peach transition-colors border-b border-paper/15 pb-2 group"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>

                <a
                  href={profileData.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between font-display text-2xl sm:text-3xl text-paper hover:text-peach transition-colors border-b border-paper/15 pb-2 group"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>

                <a
                  href={profileData.resume.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between font-display text-2xl sm:text-3xl text-paper hover:text-peach transition-colors border-b border-paper/15 pb-2 group"
                >
                  <span>View Official Resume</span>
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>

                <a
                  href={profileData.resume.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between font-display text-2xl sm:text-3xl text-paper hover:text-peach transition-colors border-b border-paper/15 pb-2 group"
                >
                  <span>Download Resume PDF</span>
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Location Note */}
            <div className="font-mono text-xs text-muted-dark">
              Navi Mumbai, Maharashtra, India • Open for remote & on-site software engineering roles
            </div>

            {/* Beside 3D Particle Ring */}
            <div className="hidden lg:block pt-4">
              <ContactParticles />
            </div>
          </div>

          {/* Right Column: Slim Underline-Style Form (No boxed fields) */}
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-dark block mb-6">
              [ Send A Message ]
            </span>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="user-name"
                  className="block font-mono text-xs uppercase tracking-wider text-muted-dark mb-1"
                >
                  Your Name
                </label>
                <input
                  id="user-name"
                  type="text"
                  {...register("name")}
                  placeholder="e.g. Jessica Smith"
                  className="w-full bg-transparent border-b border-paper/25 px-0 py-2.5 text-paper text-base focus:border-peach focus:outline-none transition-colors placeholder:text-muted-dark/50"
                />
                {errors.name && (
                  <p className="font-mono text-xs text-coral mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="user-email"
                  className="block font-mono text-xs uppercase tracking-wider text-muted-dark mb-1"
                >
                  Email Address
                </label>
                <input
                  id="user-email"
                  type="email"
                  {...register("email")}
                  placeholder="jessica@company.com"
                  className="w-full bg-transparent border-b border-paper/25 px-0 py-2.5 text-paper text-base focus:border-peach focus:outline-none transition-colors placeholder:text-muted-dark/50"
                />
                {errors.email && (
                  <p className="font-mono text-xs text-coral mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="user-message"
                  className="block font-mono text-xs uppercase tracking-wider text-muted-dark mb-1"
                >
                  Message
                </label>
                <textarea
                  id="user-message"
                  rows={3}
                  {...register("message")}
                  placeholder="Briefly describe your team opening, project, or collaboration..."
                  className="w-full bg-transparent border-b border-paper/25 px-0 py-2.5 text-paper text-base focus:border-peach focus:outline-none transition-colors placeholder:text-muted-dark/50 resize-none"
                />
                {errors.message && (
                  <p className="font-mono text-xs text-coral mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Status Message */}
              {statusMessage && (
                <div
                  className={`p-3 rounded-lg text-xs font-mono flex items-center gap-2 ${
                    statusMessage.type === "success"
                      ? "bg-emerald-950/60 text-emerald-400 border border-emerald-800"
                      : "bg-rose-950/60 text-rose-400 border border-rose-800"
                  }`}
                >
                  {statusMessage.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-full bg-peach text-ink font-mono text-xs uppercase tracking-widest font-semibold hover:bg-coral hover:text-paper transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-4 shadow-lg active:scale-95"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <span>Transmit Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer Top Strip: Copyright & Back to Top */}
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-muted-dark">
          <div>
            <span>© 2026 Apurva Patil • Personal Portfolio</span>
          </div>

          <button
            onClick={() => scrollTo("#hero")}
            className="group flex items-center gap-2 hover:text-peach transition-colors focus:outline-none"
          >
            <span>Back to top [ ↑ ]</span>
          </button>
        </div>
      </div>

      {/* Footer Giant Cropped Wordmark (Overlapping the bottom edge) */}
      <div className="w-full overflow-hidden select-none pointer-events-none opacity-20 hover:opacity-30 transition-opacity">
        <div className="font-display text-[15vw] sm:text-[18vw] leading-none tracking-tighter text-paper text-center -mb-8 sm:-mb-14">
          APURVA PATIL
        </div>
      </div>
    </section>
  );
}
