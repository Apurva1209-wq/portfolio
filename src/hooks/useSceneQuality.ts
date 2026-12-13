"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

export type SceneQuality = "high" | "lite" | "static";

interface SceneQualityState {
  quality: SceneQuality;
  webglSupported: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useSceneQuality(): SceneQualityState {
  const reducedMotion = useReducedMotion();
  const [webglSupported, setWebglSupported] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isLowEnd, setIsLowEnd] = useState(false);

  useEffect(() => {
    setWebglSupported(detectWebGLSupport());

    const checkDevice = () => {
      const mobileViewport = window.matchMedia("(max-width: 767px)").matches;
      setIsMobile(mobileViewport);

      const nav = navigator as Navigator & { deviceMemory?: number };
      const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;
      const lowCores =
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 4;
      setIsLowEnd(mobileViewport || lowMemory || lowCores);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice, { passive: true });
    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  let quality: SceneQuality = "high";
  if (reducedMotion || !webglSupported) {
    quality = "static";
  } else if (isMobile || isLowEnd) {
    quality = "lite";
  }

  return {
    quality,
    webglSupported,
    isMobile,
    reducedMotion,
  };
}
