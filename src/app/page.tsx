import { Hero } from "@/components/sections/Hero";

export default function Home() {
  return (
    <div className="relative w-full">
      <Hero />

      {/* Scroll runway for verifying 3D camera fly-through before Sections 3-8 are built */}
      <section
        id="journey-preview"
        aria-label="Scroll Journey Preview"
        className="relative min-h-[85vh] flex items-center justify-center px-5 sm:px-8 py-24"
      >
        <div className="glass-panel max-w-2xl w-full rounded-3xl p-8 sm:p-10 text-center space-y-4">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
            3D Camera Fly-Through Active
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
            Foundation &amp; Hero Stage Complete
          </h2>
          <p className="font-body text-sm sm:text-base text-slate-300 leading-relaxed">
            Scroll smoothly between the Hero and this checkpoint to inspect the
            layered Morphing Particle Sphere, mouse field reactivity, and
            scroll-driven camera fly-through before proceeding to About, Skills,
            Experience, Projects, Education, and Contact.
          </p>
        </div>
      </section>
    </div>
  );
}
