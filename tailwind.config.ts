import type { Config } from "tailwindcss";

/**
 * Theme mirrors the live danilorojas.design stylesheet (see app/globals.css).
 * Monochrome and dark by default; `html.light` swaps the same token names.
 *
 * Colours use the rgb(var(--x) / <alpha-value>) form, so opacity modifiers
 * work as normal — e.g. `border-line/10`, `text-fg/60`.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "rgb(var(--c-bg) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        panel: "rgb(var(--c-panel) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        fg: "rgb(var(--c-text) / <alpha-value>)",
        dim: "rgb(var(--c-dim) / <alpha-value>)",
        accent: "rgb(var(--c-accent) / <alpha-value>)",
        // diagram state colours (see globals.css)
        dg: {
          idle: "var(--dg-idle)",
          active: "var(--dg-active)",
          flight: "var(--dg-flight)",
          commit: "var(--dg-commit)",
          drop: "var(--dg-drop)",
        },
      },

      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-mono)", "ui-monospace", "monospace"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },

      fontSize: {
        /* the name — the largest type on the site */
        name: ["clamp(40px, 7vw, 88px)", { lineHeight: "0.95" }],
        hero: ["clamp(32px, 5vw, 64px)", { lineHeight: "1.05" }],
        h1: ["clamp(24px, 3vw, 36px)", { lineHeight: "1.15" }],
        h2: ["clamp(22px, 2.6vw, 30px)", { lineHeight: "1.2" }],
        h3: ["clamp(18px, 2vw, 22px)", { lineHeight: "1.3" }],
        lead: ["clamp(16px, 1.6vw, 19px)", { lineHeight: "1.6" }],
        body: ["15px", { lineHeight: "1.65" }],
        small: ["13px", { lineHeight: "1.6" }],
        micro: ["11px", { lineHeight: "1.4" }],
        nano: ["10px", { lineHeight: "1.4" }],
      },

      letterSpacing: {
        snug: "-0.01em",
        snugger: "-0.02em",
        tight: "-0.04em",
        loose: "0.08em",
        code: "0.1em",
        micro: "0.16em",
      },

      lineHeight: {
        hero: "1.05",
        essay: "1.75",
      },

      borderRadius: {
        none: "0",
        sm: "2px",
        DEFAULT: "3px",
        card: "4px",
        pill: "9999px",
      },

      maxWidth: {
        container: "80rem",
        narrow: "42rem",
        wide: "88rem",
      },

      spacing: {
        "pad-x": "clamp(20px, 4vw, 32px)",
        section: "clamp(72px, 10vw, 120px)",
        grid: "80px",
      },

      transitionTimingFunction: {
        standard: "cubic-bezier(0.4, 0, 0.2, 1)",
        reveal: "cubic-bezier(0.16, 1, 0.3, 1)",
      },

      transitionDuration: {
        theme: "400ms",
      },

      keyframes: {
        spin: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },

      animation: {
        /** Hero technical diagram — matches the source site's 24s loop. */
        "spin-slow": "spin 24s linear infinite",
      },

      zIndex: {
        nav: "50",
        toast: "60",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
