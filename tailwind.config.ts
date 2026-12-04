import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "rgb(var(--studio-canvas) / <alpha-value>)",
        surface: "rgb(var(--studio-surface) / <alpha-value>)",
        panel: "rgb(var(--studio-panel) / <alpha-value>)",
        foreground: "rgb(var(--studio-foreground) / <alpha-value>)",
        muted: "rgb(var(--studio-muted) / <alpha-value>)",
        accent: "rgb(var(--studio-accent) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        soft: "0 18px 50px rgb(0 0 0 / 35%)",
      },
    },
  },
  plugins: [],
};

export default config;
