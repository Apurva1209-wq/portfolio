import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#040714",
        abyss: "#070B1E",
        nebula: "#0B112B",
        violet: {
          electric: "#8B5CF6",
          glow: "#A78BFA",
          deep: "#5B21B6",
        },
        cyan: {
          electric: "#22D3EE",
          glow: "#67E8F9",
          deep: "#0891B2",
        },
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-alt": "var(--surface-alt)",
        border: "var(--border)",
        text: "var(--text)",
        muted: "var(--muted)",
        accent: {
          DEFAULT: "var(--accent)",
          secondary: "var(--accent-secondary)",
          soft: "var(--accent-soft)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: {
        content: "1280px",
        prose: "62ch",
      },
      boxShadow: {
        "glow-violet": "0 0 36px -6px rgba(139, 92, 246, 0.45)",
        "glow-cyan": "0 0 36px -6px rgba(34, 211, 238, 0.4)",
        glass: "0 18px 50px -12px rgba(2, 5, 18, 0.75)",
      },
    },
  },
  plugins: [],
};

export default config;
