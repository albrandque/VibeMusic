import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
      },
      colors: {
        // Designs tokens do VibeMusic
        base: {
          DEFAULT: "#050508",
          100:     "#0a0a12",
          200:     "#12121e",
          300:     "#1a1a28",
        },
        vibe: {
          dark:          "#8b5cf6",
          sad:           "#3b82f6",
          nostalgic:     "#f59e0b",
          dreamy:        "#a78bfa",
          chill:         "#06b6d4",
          underground:   "#ec4899",
          cinematic:     "#f97316",
          latenight:     "#818cf8",
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      backgroundImage: {
        "glass": "linear-gradient(135deg, rgba(255,255,255, 0.05), rgba(255,255,255,0.01))",
        "glass-hover": "linear-gradient(135deg), rgba(255,255,255,0.08), rgba(255,255,255,0.02)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease forwards",
        "slide-up": "slideUp 0.5s ease forwards",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
        "spin-slow": "spin 3s linear infinite",
        "glow": "glow 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        slideUp: { from: { opacity: "0", transform: "translateY(20px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        glow: { "0%,100%": { boxShadow: "0 0 20px rgba(139,92,246,0.3)" }, "50%": { boxShadow: "0 0 40px rgba(139,92,246,0.6)" } },
      },
    },
  },
  plugins: [],
};

export default config;