import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F5F4EF",
        panel: "#EFEDE6",
        ink: { DEFAULT: "#171A1C", soft: "#3C4247" },
        muted: "#6B7076",
        line: { DEFAULT: "#DEDBD2", strong: "#C9C6BA" },
        blue: {
          50: "#ECF1FC",
          100: "#D6E1F8",
          200: "#B4C8F0",
          500: "#2459D3",
          600: "#1F4EBE",
          700: "#1A3F97",
          900: "#132C66",
        },
        orange: {
          50: "#FBF1E7",
          100: "#F6E0C9",
          500: "#D97736",
          600: "#C0652A",
          700: "#9A4F1F",
        },
        red: { 50: "#FAEAE7", 500: "#BE3F2D", 600: "#A5341F" },
        app: {
          bg: "#FFFFFF",
          line: "#E7E9EC",
          soft: "#F4F6F8",
          muted: "#6E767D",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { container: "1200px", prose: "640px" },
      borderRadius: { sm: "5px", DEFAULT: "7px", md: "8px", lg: "10px", xl: "12px" },
      boxShadow: {
        xs: "0 1px 2px rgba(23,26,28,.05)",
        panel:
          "0 1px 2px rgba(23,26,28,.04), 0 12px 28px -14px rgba(23,26,28,.16)",
        float:
          "0 2px 6px rgba(23,26,28,.05), 0 36px 70px -34px rgba(19,44,102,.22)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: { "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both" },
    },
  },
  plugins: [],
};

export default config;
