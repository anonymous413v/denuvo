import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0eeff",
          100: "#e4e0ff",
          200: "#cdc5ff",
          300: "#ae9fff",
          400: "#8b6fff",
          500: "#5B4BFF",
          600: "#4a37f5",
          700: "#3d29e0",
          800: "#3222b5",
          900: "#2a1d8f",
          950: "#190e5c",
        },
        secondary: {
          50: "#f5f3ff",
          100: "#ede8ff",
          200: "#ddd5ff",
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8B5CF6",
          600: "#7c3aed",
          700: "#6d28d9",
          800: "#5b21b6",
          900: "#4c1d95",
        },
        background: "#FAFAFC",
        surface: "#FFFFFF",
        "text-primary": "#111827",
        "text-secondary": "#6B7280",
        "text-muted": "#9CA3AF",
        border: "#E5E7EB",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #5B4BFF 0%, #8B5CF6 100%)",
        "gradient-hero": "linear-gradient(135deg, #f0eeff 0%, #fafafc 50%, #f5f3ff 100%)",
        "gradient-card": "linear-gradient(135deg, rgba(91,75,255,0.05) 0%, rgba(139,92,246,0.05) 100%)",
      },
      boxShadow: {
        soft: "0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)",
        card: "0 4px 25px -5px rgba(91, 75, 255, 0.15), 0 10px 10px -5px rgba(91, 75, 255, 0.04)",
        glow: "0 0 30px rgba(91, 75, 255, 0.3)",
        "glow-sm": "0 0 15px rgba(91, 75, 255, 0.2)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
