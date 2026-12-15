import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class", // Toggled by next-themes
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)"],
        heading: ["var(--font-space)"],
      },
      colors: {
        zen: {
          bg: "rgb(var(--zen-bg) / <alpha-value>)",
          paper: "rgb(var(--zen-paper) / <alpha-value>)",
          surface: "rgb(var(--zen-surface) / <alpha-value>)",
          text: "rgb(var(--zen-text) / <alpha-value>)",
          subtext: "rgb(var(--zen-subtext) / <alpha-value>)",
          accent: "rgb(var(--zen-accent) / <alpha-value>)",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-in-out forwards",
        "slide-up": "slideUp 0.8s ease-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;
