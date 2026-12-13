"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./useReducedMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type ScrollListener = (progress: number) => void;

interface LenisContextType {
  lenis: Lenis | null;
  scrollTo: (
    target: string | HTMLElement,
    options?: { offset?: number; duration?: number }
  ) => void;
  scrollProgressRef: React.MutableRefObject<number>;
  subscribeScrollProgress: (listener: ScrollListener) => () => void;
}

const fallbackProgressRef = { current: 0 };

const LenisContext = createContext<LenisContextType>({
  lenis: null,
  scrollTo: () => {},
  scrollProgressRef: fallbackProgressRef,
  subscribeScrollProgress: () => () => {},
});

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const scrollProgressRef = useRef(0);
  const listenersRef = useRef<Set<ScrollListener>>(new Set());
  const reducedMotion = useReducedMotion();

  const subscribeScrollProgress = useCallback((listener: ScrollListener) => {
    listenersRef.current.add(listener);
    listener(scrollProgressRef.current);
    return () => {
      listenersRef.current.delete(listener);
    };
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: reducedMotion ? 0.25 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: !reducedMotion,
      touchMultiplier: 1.4,
    });

    setLenisInstance(lenis);

    const updateProgress = () => {
      ScrollTrigger.update();
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollProgressRef.current = progress;
      listenersRef.current.forEach((listener) => listener(progress));
    };

    lenis.on("scroll", updateProgress);
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      updateProgress();
    }, 450);

    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(tickerCallback);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      lenis.destroy();
    };
  }, [reducedMotion]);

  const scrollTo = (
    target: string | HTMLElement,
    options?: { offset?: number; duration?: number }
  ) => {
    if (lenisInstance) {
      lenisInstance.scrollTo(target, {
        offset: options?.offset ?? 0,
        duration: options?.duration ?? (reducedMotion ? 0.3 : 1.15),
      });
    } else if (typeof target === "string") {
      document
        .querySelector(target)
        ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <LenisContext.Provider
      value={{
        lenis: lenisInstance,
        scrollTo,
        scrollProgressRef,
        subscribeScrollProgress,
      }}
    >
      {children}
    </LenisContext.Provider>
  );
}

export function useLenis() {
  return useContext(LenisContext);
}
