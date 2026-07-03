import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#0d0a08",
          50: "#1f1813",
          100: "#161210",
        },
        ember: {
          DEFAULT: "#ff6b2c",
          light: "#ff9d3d",
        },
        amber: "#f5a623",
        cream: "#f5ead6",
        muted: "#a89a8a",
        line: "rgba(245,234,214,0.10)",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Playfair Display", "serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 20px 60px rgba(0,0,0,.55)",
        ember: "0 14px 40px rgba(255,107,44,.4)",
      },
      keyframes: {
        bob: {
          "0%,100%": { transform: "translate(-50%,0)" },
          "50%": { transform: "translate(-50%,-10px)" },
        },
        fade: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        bob: "bob 2.2s ease-in-out infinite",
        fade: "fade .4s ease",
      },
    },
  },
  plugins: [],
};

export default config;