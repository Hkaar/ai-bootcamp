import type { Config } from "tailwindcss";

// ─── Design Tokens ────────────────────────────────────────────────────────────
// Source of truth: DESIGN.md
// Colors reference CSS custom properties so opacity modifiers (e.g. /50) work.

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    // ── Breakpoints (from DESIGN.md responsive section) ──────────────────────
    screens: {
      sm: "480px",
      md: "810px",   // Tablet — nav becomes hamburger, grids collapse
      lg: "1024px",
      xl: "1200px",  // Desktop max content width
    },

    // ── Container ─────────────────────────────────────────────────────────────
    container: {
      center: true,
      padding: {
        DEFAULT: "20px",
        md: "30px",
        xl: "40px",
      },
      screens: {
        xl: "1200px",
      },
    },

    extend: {
      // ── Color Palette ───────────────────────────────────────────────────────
      // Using CSS variable references so opacity modifiers work (e.g. bg-canvas/80)
      colors: {
        // Brand & text
        primary:        "rgb(var(--color-primary) / <alpha-value>)",
        "on-primary":   "rgb(var(--color-on-primary) / <alpha-value>)",
        ink:            "rgb(var(--color-ink) / <alpha-value>)",
        "ink-muted":    "rgb(var(--color-ink-muted) / <alpha-value>)",
        // Accent — signal color only (links, focus, selected)
        "accent-blue":  "rgb(var(--color-accent-blue) / <alpha-value>)",
        // Surfaces (elevation ladder: canvas → surface-1 → surface-2)
        canvas:         "rgb(var(--color-canvas) / <alpha-value>)",
        "surface-1":    "rgb(var(--color-surface-1) / <alpha-value>)",
        "surface-2":    "rgb(var(--color-surface-2) / <alpha-value>)",
        // Borders
        hairline:       "rgb(var(--color-hairline) / <alpha-value>)",
        "hairline-soft":"rgb(var(--color-hairline-soft) / <alpha-value>)",
        // Inverse (for light-on-dark pill CTAs)
        "inverse-canvas":"rgb(var(--color-inverse-canvas) / <alpha-value>)",
        "inverse-ink":  "rgb(var(--color-inverse-ink) / <alpha-value>)",
        // Gradient atmosphere cards
        "gradient-violet":  "rgb(var(--color-gradient-violet) / <alpha-value>)",
        "gradient-magenta": "rgb(var(--color-gradient-magenta) / <alpha-value>)",
        "gradient-orange":  "rgb(var(--color-gradient-orange) / <alpha-value>)",
        "gradient-coral":   "rgb(var(--color-gradient-coral) / <alpha-value>)",
        // Semantic
        "semantic-success": "rgb(var(--color-semantic-success) / <alpha-value>)",
      },

      // ── Typography ──────────────────────────────────────────────────────────
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        body:    ["var(--font-body)",    "system-ui", "sans-serif"],
        code:    ["var(--font-code)",    "ui-monospace", "monospace"],
      },

      // ── Type Scale (from DESIGN.md) ─────────────────────────────────────────
      fontSize: {
        "display-xxl": ["110px", { lineHeight: "0.85",  letterSpacing: "-5.5px"  }],
        "display-xl":  ["85px",  { lineHeight: "0.95",  letterSpacing: "-4.25px" }],
        "display-lg":  ["62px",  { lineHeight: "1.00",  letterSpacing: "-3.1px"  }],
        "display-md":  ["32px",  { lineHeight: "1.13",  letterSpacing: "-1.0px"  }],
        headline:      ["22px",  { lineHeight: "1.20",  letterSpacing: "-0.8px"  }],
        subhead:       ["24px",  { lineHeight: "1.30",  letterSpacing: "-0.01px" }],
        "body-lg":     ["18px",  { lineHeight: "1.30",  letterSpacing: "-0.18px" }],
        body:          ["15px",  { lineHeight: "1.30",  letterSpacing: "-0.15px" }],
        "body-sm":     ["14px",  { lineHeight: "1.40",  letterSpacing: "-0.14px" }],
        caption:       ["13px",  { lineHeight: "1.20",  letterSpacing: "-0.13px" }],
        micro:         ["12px",  { lineHeight: "1.20",  letterSpacing: "-0.12px" }],
        button:        ["14px",  { lineHeight: "1.0",   letterSpacing: "-0.14px" }],
      },

      // ── Border Radius ───────────────────────────────────────────────────────
      borderRadius: {
        xs:   "4px",
        sm:   "6px",
        md:   "10px",
        lg:   "15px",
        xl:   "20px",
        xxl:  "30px",
        pill: "100px",
        full: "9999px",
      },

      // ── Spacing ─────────────────────────────────────────────────────────────
      // Base unit: 5px (Framer system)
      spacing: {
        hair:    "1px",
        xxs:     "4px",
        xs:      "8px",
        sm:      "12px",
        md:      "15px",
        lg:      "20px",
        xl:      "30px",
        xxl:     "40px",
        section: "96px",
      },

      // ── Elevation / Box Shadow ───────────────────────────────────────────────
      // Level 0: flat (no shadow)   — canvas-mounted type, FAQ, footer
      // Level 1: charcoal lift      — pricing cards, secondary buttons
      // Level 2: light-edge + drop  — floating cards, modals
      // Level 3: selected blue ring — focus inputs, selected state
      boxShadow: {
        "depth-1": "0 8px 32px 0 rgba(0, 0, 0, 0.40)",
        "depth-2": "0 0.5px 0 0 rgba(255,255,255,0.10), 0px 10px 30px rgba(0, 0, 0, 0.25)",
        "depth-3": "0 0 0 1px rgba(0, 153, 255, 0.15)",
      },

      // ── Custom Keyframe Animations ───────────────────────────────────────────
      keyframes: {
        "fade-in": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6" },
          "50%":      { opacity: "1" },
        },
        "spin-slow": {
          "0%":   { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "shimmer": {
          "0%":   { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
      },
      animation: {
        "fade-in":    "fade-in 0.5s ease forwards",
        "fade-up":    "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) forwards",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        "spin-slow":  "spin-slow 12s linear infinite",
        "shimmer":    "shimmer 3s linear infinite",
      },

      // ── Transition Timing ────────────────────────────────────────────────────
      transitionTimingFunction: {
        "expo-out": "cubic-bezier(0.16, 1, 0.3, 1)",
        "expo-in":  "cubic-bezier(0.7, 0, 0.84, 0)",
      },

      // ── Backdrop blur ────────────────────────────────────────────────────────
      backdropBlur: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
      },
    },
  },

  plugins: [],
};

export default config;
