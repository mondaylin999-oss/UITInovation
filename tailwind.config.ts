import type { Config } from "tailwindcss";

/**
 * Tailwind mirror of the Warm Ivory tokens in src/app/tokens.css.
 * Components read the CSS custom properties directly, so this file is
 * kept in sync for utility use inside src.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: {
          primary: "var(--color-surface-primary)",
          secondary: "var(--color-surface-secondary)",
          subtle: "var(--color-surface-subtle)",
          raised: "var(--color-surface-raised)",
          strong: "var(--color-surface-strong)",
          inverted: "var(--color-surface-inverted)",
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          tertiary: "var(--color-text-tertiary)",
          inverted: "var(--color-text-inverted)",
        },
        action: {
          primary: "var(--color-action-primary)",
          secondary: "var(--color-action-secondary)",
          tertiary: "var(--color-action-tertiary)",
        },
        border: {
          primary: "var(--color-border-primary)",
          secondary: "var(--color-border-secondary)",
          strong: "var(--color-border-strong)",
          focus: "var(--color-border-focus)",
        },
        primary: {
          500: "var(--color-primary-500)",
          600: "var(--color-primary-600)",
        },
        secondary: {
          500: "var(--color-secondary-500)",
          600: "var(--color-secondary-600)",
        },
        accent: {
          500: "var(--color-accent-500)",
          600: "var(--color-accent-600)",
        },
      },
      spacing: {
        0: "var(--space-0)",
        2: "var(--space-2)",
        4: "var(--space-4)",
        8: "var(--space-8)",
        12: "var(--space-12)",
        16: "var(--space-16)",
        24: "var(--space-24)",
        32: "var(--space-32)",
        40: "var(--space-40)",
        48: "var(--space-48)",
        64: "var(--space-64)",
        80: "var(--space-80)",
        96: "var(--space-96)",
      },
      borderRadius: {
        none: "var(--radius-0)",
        sm: "var(--radius-4)",
        DEFAULT: "var(--radius-8)",
        md: "var(--radius-8)",
        lg: "var(--radius-12)",
        xl: "var(--radius-16)",
        "2xl": "var(--radius-24)",
        full: "var(--radius-full)",
      },
      fontFamily: {
        heading: ["var(--font-heading)"],
        body: ["var(--font-body)"],
        data: ["var(--font-data)"],
      },
    },
  },
  plugins: [],
};

export default config;
