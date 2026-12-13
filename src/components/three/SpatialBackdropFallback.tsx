"use client";

import React from "react";

export function SpatialBackdropFallback({
  staticMode = false,
}: {
  staticMode?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#040714]"
    >
      {/* Electric violet & cyan radial nebula glows */}
      <div className="absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full bg-violet-600/20 blur-[140px]" />
      <div className="absolute top-1/4 right-[-8%] w-[620px] h-[620px] rounded-full bg-cyan-500/15 blur-[150px]" />
      <div className="absolute bottom-[-20%] left-1/3 w-[520px] h-[520px] rounded-full bg-indigo-600/20 blur-[140px]" />

      {/* Subtle cyber perspective grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_45%,transparent_100%)]" />

      {/* Static / pre-WebGL orbital sphere silhouette */}
      <svg
        viewBox="0 0 600 600"
        className={`absolute right-[2%] top-1/2 -translate-y-1/2 w-[360px] sm:w-[480px] lg:w-[560px] h-auto opacity-35 ${
          staticMode ? "" : "animate-pulse"
        }`}
        fill="none"
      >
        <defs>
          <radialGradient id="sphereGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#040714" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="300" r="240" fill="url(#sphereGlow)" />
        <circle
          cx="300"
          cy="300"
          r="170"
          stroke="#8B5CF6"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="215"
          ry="72"
          transform="rotate(-24 300 300)"
          stroke="#22D3EE"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="200"
          ry="68"
          transform="rotate(28 300 300)"
          stroke="#A78BFA"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
