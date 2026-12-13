"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  colors: {
    bg: string;
    surface: string;
    surfaceAlt: string;
    text: string;
    muted: string;
    border: string;
    accent: string;
    accentSoft: string;
    accentInk: string;
  };
}

const themeColors = {
  light: {
    bg: "#FAF7F4",
    surface: "#FFFFFF",
    surfaceAlt: "#F3EDE7",
    text: "#1C1917",
    muted: "#5F5852",
    border: "#E7DFD7",
    accent: "#E8896A",
    accentSoft: "#FFE4D6",
    accentInk: "#B4533A",
  },
  dark: {
    bg: "#0F1012",
    surface: "#17181B",
    surfaceAlt: "#1E2024",
    text: "#F2EEEA",
    muted: "#A39C95",
    border: "rgba(255, 255, 255, 0.09)",
    accent: "#FFB89A",
    accentSoft: "rgba(255, 184, 154, 0.12)",
    accentInk: "#FFB89A",
  },
};

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  toggleTheme: () => {},
  colors: themeColors.light,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("apurva-portfolio-theme") as Theme | null;
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
      if (saved === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      document.documentElement.classList.remove("dark");
    }
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("apurva-portfolio-theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const currentColors = themeColors[theme];

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors: currentColors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
