import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAF7",
        surface: "#FFFFFF",
        ink: {
          DEFAULT: "#0C0E0D",
          soft: "#3B423F",
          muted: "#6B726E",
        },
        line: {
          DEFAULT: "#E8E5DD",
          strong: "#D8D4C9",
        },
        brand: {
          50: "#EBF5F0",
          100: "#D4EBE0",
          200: "#A6D6C1",
          500: "#0E8A63",
          600: "#0B6E52",
          700: "#09573F",
          900: "#063828",
        },
        status: {
          match: "#0E7A52",
          "match-bg": "#E6F3EC",
          probable: "#9A6B00",
          "probable-bg": "#FBF2DC",
          incompatible: "#B23A2E",
          "incompatible-bg": "#FBE9E6",
          insufficient: "#5B6360",
          "insufficient-bg": "#EEEEEA",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        container: "1200px",
      },
      borderRadius: {
        xl: "14px",
        "2xl": "20px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(12,14,13,0.04), 0 8px 24px -12px rgba(12,14,13,0.12)",
        lift: "0 2px 4px rgba(12,14,13,0.04), 0 24px 48px -24px rgba(12,14,13,0.22)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
