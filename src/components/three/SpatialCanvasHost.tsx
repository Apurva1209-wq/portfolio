"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useSceneQuality } from "@/hooks/useSceneQuality";
import { SpatialBackdropFallback } from "./SpatialBackdropFallback";

const LazySpatialScene = dynamic(() => import("./SpatialScene"), {
  ssr: false,
  loading: () => <SpatialBackdropFallback />,
});

export function SpatialCanvasHost() {
  const { quality, isMobile } = useSceneQuality();

  if (quality === "static") {
    return <SpatialBackdropFallback staticMode />;
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_80%_60%_at_70%_40%,rgba(139,92,246,0.14),rgba(34,211,238,0.06)_45%,#040714_85%)]"
      />
      <LazySpatialScene quality={quality} isMobile={isMobile} />
    </>
  );
}
