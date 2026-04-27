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
        brand: {
          blue: "#0052CC",
          "blue-dark": "#003A99",
          "blue-light": "#E8F0FE",
          teal: "#00A3BF",
          navy: "#0A1628",
          "navy-soft": "#1C2E4A",
        },
        neutral: {
          50: "#F8F9FB",
          100: "#F1F3F6",
          200: "#E2E6EC",
          300: "#C9D1DC",
          400: "#8896A8",
          500: "#5C6B7E",
          600: "#3D4F63",
          700: "#263447",
          800: "#162032",
          900: "#0A1628",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      fontSize: {
        "label-sm": ["0.6875rem", { lineHeight: "1rem", letterSpacing: "0.08em" }],
        "label": ["0.75rem", { lineHeight: "1rem", letterSpacing: "0.06em" }],
        "label-lg": ["0.875rem", { lineHeight: "1.25rem", letterSpacing: "0.04em" }],
      },
      maxWidth: {
        "8xl": "88rem",
      },
      boxShadow: {
        "card": "0 1px 3px rgba(10,22,40,0.06), 0 4px 16px rgba(10,22,40,0.08)",
        "card-hover": "0 4px 8px rgba(10,22,40,0.08), 0 12px 32px rgba(10,22,40,0.12)",
        "nav": "0 1px 0 rgba(10,22,40,0.08)",
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease-out forwards",
        "marquee": "marquee 28s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
