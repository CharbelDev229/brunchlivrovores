import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/layout/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brunch: {
          green:    "#17A34A", // Vert vif du logo
          greenDark:"#15803D",
          yellow:   "#FDE047", // Jaune du logo
          gold:     "#EAB308",
          cream:    "#FAFAFA", // Fond clair
          warm:     "#F3F4F6", // Fond légèrement teinté
          dark:     "#111827", // Texte sombre
          muted:    "#6B7280", // Texte secondaire
          bordeaux: "#4A0E0E", // Bordeaux pour le contraste
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans:  ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "green-gradient":   "linear-gradient(135deg, #17A34A 0%, #15803D 100%)",
        "hero-overlay":     "linear-gradient(to bottom, rgba(17,24,39,0.3) 0%, rgba(17,24,39,0.85) 100%)",
        "yellow-shimmer":   "linear-gradient(90deg, #EAB308, #FDE047, #EAB308)",
      },
      animation: {
        "fade-in":    "fadeIn 0.7s ease-in-out",
        "slide-up":   "slideUp 0.6s ease-out",
        "slide-down": "slideDown 0.4s ease-out",
        "float":      "float 4s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "shimmer":    "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeIn:    { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideUp:   { "0%": { transform: "translateY(24px)", opacity: "0" }, "100%": { transform: "translateY(0)", opacity: "1" } },
        slideDown: { "0%": { transform: "translateY(-16px)", opacity: "0" }, "100%": { transform: "translateY(0)", opacity: "1" } },
        float:     { "0%,100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-12px)" } },
        shimmer:   { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
      },
      boxShadow: {
        "green-glow": "0 0 30px rgba(23, 163, 74, 0.35)",
        "yellow-glow":"0 0 20px rgba(253, 224, 71, 0.4)",
        "card":       "0 4px 24px rgba(17, 24, 39, 0.08)",
        "card-hover": "0 8px 40px rgba(17, 24, 39, 0.15)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
    },
  },
  plugins: [],
};
export default config;
