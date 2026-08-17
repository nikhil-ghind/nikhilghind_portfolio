import type { Config } from "tailwindcss";

/**
 * Theme mirrors the danilorojas.design token set (see app/globals.css).
 * Single light "warm paper" mode — no dark variant by design.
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
        // Surfaces — named `surface` (not `bg`) so utilities read
        // `bg-surface-alt` rather than the doubled-up `bg-bg-alt`.
        surface: {
          deep: "var(--bg-deep)",
          DEFAULT: "var(--bg-primary)",
          alt: "var(--bg-alt)",
          paper: "var(--bg-paper)",
          elevated: "var(--bg-elevated)",
          "elevated-2": "var(--bg-elevated-2)",
          inset: "var(--bg-inset)",
        },
        // Ink scale
        ink: {
          DEFAULT: "var(--ink)",
          body: "var(--ink-body)",
          85: "var(--ink-85)",
          70: "var(--ink-70)",
          60: "var(--ink-60)",
          50: "var(--ink-50)",
          40: "var(--ink-40)",
          subtle: "var(--ink-subtle)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          ink: "var(--accent-ink)",
          deep: "var(--accent-deep)",
          soft: "var(--accent-soft)",
          ring: "var(--accent-ring)",
          line: "var(--accent-line)",
        },
        signal: {
          cool: "var(--signal-cool)",
          warn: "var(--signal-warn)",
          pos: "var(--signal-pos)",
          neg: "var(--signal-neg)",
        },
        line: {
          DEFAULT: "var(--line)",
          strong: "var(--line-strong)",
          soft: "var(--line-soft)",
          paper: "var(--line-paper)",
          "paper-soft": "var(--line-paper-soft)",
        },

        // shadcn primitive bridge
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
      },

      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-mono)", "ui-monospace", "monospace"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },

      fontSize: {
        hero: ["clamp(26px, 3.4vw, 42px)", { lineHeight: "1.18" }],
        h1: ["clamp(22px, 2.6vw, 30px)", { lineHeight: "1.2" }],
        h2: ["clamp(24px, 4vw, 40px)", { lineHeight: "1.1" }],
        h3: ["clamp(20px, 2.8vw, 28px)", { lineHeight: "1.25" }],
        lead: ["clamp(17px, 1.9vw, 20px)", { lineHeight: "1.45" }],
        body: ["16px", { lineHeight: "1.55" }],
        small: ["14px", { lineHeight: "1.55" }],
        micro: ["12px", { lineHeight: "1.4" }],
        nano: ["11px", { lineHeight: "1.4" }],
      },

      letterSpacing: {
        snug: "-0.01em",
        snugger: "-0.02em",
        tight: "-0.04em",
        tighter: "-0.05em",
        loose: "0.08em",
        code: "0.14em",
        micro: "0.16em",
      },

      lineHeight: {
        hero: "0.95",
        essay: "1.7",
      },

      borderRadius: {
        sm: "4px",
        DEFAULT: "8px",
        card: "12px",
        lg: "16px",
        xl: "24px",
        pill: "9999px",
      },

      boxShadow: {
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
        float: "var(--shadow-float)",
        artifact: "var(--shadow-artifact)",
      },

      maxWidth: {
        container: "80rem",
        narrow: "42rem",
        wide: "88rem",
      },

      spacing: {
        "pad-x": "clamp(20px, 4vw, 32px)",
        section: "clamp(72px, 10vw, 120px)",
      },

      transitionTimingFunction: {
        standard: "var(--ease-standard)",
        emphasize: "var(--ease-emphasize)",
      },

      transitionDuration: {
        instant: "var(--dur-instant)",
        fast: "var(--dur-fast)",
        base: "var(--dur-base)",
        slow: "var(--dur-slow)",
      },

      zIndex: {
        nav: "50",
        toast: "60",
        modal: "70",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
