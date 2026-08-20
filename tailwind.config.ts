import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#090D13",
        surface: "#10151F",
        "surface-alt": "#131A25",
        border: "#1E2733",
        ink: "#E7EDF4",
        muted: "#8A97A8",
        accent: "#33E6C4",
        "accent-dim": "#1E8F7C",
        aws: "#FF9900",
        docker: "#2496ED",
      },
      fontFamily: {
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
      },
      backgroundImage: {
        grid:
          "linear-gradient(to right, #1E2733 1px, transparent 1px), linear-gradient(to bottom, #1E2733 1px, transparent 1px)",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        "flow-x": {
          "0%": { left: "-6%" },
          "100%": { left: "106%" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-ring": {
          "0%": { boxShadow: "0 0 0 0 rgba(51,230,196,0.45)" },
          "100%": { boxShadow: "0 0 0 10px rgba(51,230,196,0)" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        "flow-x": "flow-x 3.2s linear infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both",
        "pulse-ring": "pulse-ring 2s cubic-bezier(0.4,0,0.6,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
