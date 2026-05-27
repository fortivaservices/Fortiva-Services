import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      colors: {
        brand: {
          primary: "var(--color-brand-primary)",
          secondary: "var(--color-brand-secondary)",
          blue: "var(--color-brand-blue)",
          accent: "var(--color-brand-accent)",
          "accent-light": "var(--color-brand-accent-light)",
          muted: "var(--color-brand-muted)",
        },
        surface: {
          DEFAULT: "var(--color-surface)",
          elevated: "var(--color-surface-elevated)",
          border: "var(--color-surface-border)",
          muted: "var(--color-surface-muted)",
        },
        content: {
          DEFAULT: "var(--color-content)",
          muted: "var(--color-content-muted)",
          inverse: "var(--color-content-inverse)",
          "inverse-muted": "var(--color-content-inverse-muted)",
          "inverse-subtle": "var(--color-content-inverse-subtle)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -6px rgba(7, 20, 40, 0.1)",
        premium: "0 20px 50px -20px rgba(7, 20, 40, 0.18)",
        "premium-lg": "0 28px 64px -24px rgba(7, 20, 40, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
