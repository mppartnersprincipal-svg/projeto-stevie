import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#1B2A4E",
          soft: "#2F3E63",
          deep: "#0E1A38",
          night: "#08122A",
        },
        sage: {
          DEFAULT: "#9DB39D",
          deep: "#6E8A6E",
          soft: "#C4D2C4",
        },
        paper: {
          DEFAULT: "#FBF8F1",
          2: "#F1ECDF",
          3: "#E8E1CF",
        },
        terracotta: {
          DEFAULT: "#C97A3F",
          deep: "#A85F2A",
          soft: "#E2A878",
          glow: "#F2C8A1",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.5rem, 6vw + 1rem, 5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2rem, 4vw + 1rem, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.625rem, 2.5vw + 1rem, 2.5rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "stat-xl": ["clamp(2.5rem, 5vw + 1rem, 4rem)", { lineHeight: "1", letterSpacing: "-0.03em" }],
      },
      maxWidth: {
        container: "1200px",
        prose: "65ch",
      },
      borderRadius: {
        card: "8px",
        button: "9999px",
      },
      boxShadow: {
        editorial: "0 1px 0 rgba(27,42,78,0.06)",
        "editorial-lifted": "0 8px 24px -12px rgba(27,42,78,0.18)",
        "editorial-deep": "0 24px 60px -28px rgba(27,42,78,0.35)",
        "terracotta-glow": "0 0 0 1px rgba(201,122,63,0.18), 0 14px 40px -14px rgba(201,122,63,0.55)",
        "inner-paper": "inset 0 1px 0 rgba(251,248,241,0.06)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "marquee-x": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "shimmer-x": {
          "0%": { transform: "translateX(-110%)" },
          "100%": { transform: "translateX(110%)" },
        },
        "soft-float": {
          "0%,100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(-1.2deg)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "0.5" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "marquee-x": "marquee-x 40s linear infinite",
        "marquee-slow": "marquee-x 60s linear infinite",
        "fade-up": "fade-up 600ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "shimmer-x": "shimmer-x 2.6s cubic-bezier(0.22, 1, 0.36, 1) infinite",
        "soft-float": "soft-float 7s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
