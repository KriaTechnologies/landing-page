import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FBFAF8",
        ink: { DEFAULT: "#101512", soft: "#3A433D" },
        muted: "#5C655E",
        line: { DEFAULT: "#E8E4DA", strong: "#DAD4C6" },
        accent: {
          50: "#EAF3EE",
          100: "#D3E7DE",
          200: "#AED3C3",
          500: "#0E8663",
          600: "#0B6B52",
          700: "#084F3C",
          900: "#063528",
        },
        app: {
          line: "#EAEDEE",
          muted: "#79847F",
          soft: "#F6F8F7",
        },
        status: {
          match: "#0E7A52",
          "match-bg": "#E6F3EC",
          prob: "#9A6B00",
          "prob-bg": "#FBF2DC",
          inc: "#B23A2E",
          "inc-bg": "#FBE9E6",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { container: "1180px", narrow: "920px" },
      borderRadius: { xl: "14px", "2xl": "18px", "3xl": "26px" },
      boxShadow: {
        card: "0 1px 2px rgba(16,21,18,.05), 0 10px 24px -14px rgba(16,21,18,.14)",
        float:
          "0 40px 90px -45px rgba(11,107,82,.30), 0 18px 44px -26px rgba(16,21,18,.20)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
