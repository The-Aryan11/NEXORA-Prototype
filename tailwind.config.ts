import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        nexora: {
          bg: "#0a1628",
          "bg-light": "#0f2035",
          geopolitics: "#00d2ff",
          economics: "#22c55e",
          defense: "#3b82f6",
          technology: "#a855f7",
          climate: "#f59e0b",
          society: "#ec4899",
        },
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "fade-in": "fade-in 0.5s ease-out forwards",
        "fade-in-up": "fade-in-up 0.6s ease-out forwards",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        "typing-cursor": "typing-cursor 1s step-end infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(-250%)" },
        },
        "glow-pulse": {
          "0%, 100%": {
            textShadow:
              "0 0 8px rgba(0,210,255,0.6), 0 0 16px rgba(0,210,255,0.3)",
          },
          "50%": {
            textShadow:
              "0 0 16px rgba(0,210,255,0.9), 0 0 32px rgba(0,210,255,0.5), 0 0 48px rgba(0,210,255,0.3)",
          },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(1.5)" },
        },
        "typing-cursor": {
          "0%, 100%": { borderColor: "transparent" },
          "50%": { borderColor: "white" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
