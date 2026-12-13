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
        paper: "var(--paper)",
        "paper-2": "var(--paper-2)",
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        peach: {
          DEFAULT: "var(--peach)",
          soft: "var(--peach-soft)",
          coral: "var(--coral)",
        },
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-alt": "var(--surface-alt)",
        border: "var(--border)",
        text: "var(--text)",
        muted: "var(--muted)",
        accent: {
          DEFAULT: "var(--accent)",
          soft: "var(--accent-soft)",
          ink: "var(--accent-ink)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: {
        content: "1280px",
        prose: "62ch",
      },
      boxShadow: {
        offset: "8px 8px 0px 0px rgba(255, 159, 122, 0.8)",
        "offset-dark": "8px 8px 0px 0px rgba(20, 17, 15, 0.9)",
        soft: "0 10px 30px -4px rgba(20, 17, 15, 0.06)",
        elevated: "0 20px 45px -8px rgba(20, 17, 15, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
