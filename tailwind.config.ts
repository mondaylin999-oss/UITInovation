import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#e9ecdf",
        "paper-deep": "#dce2d1",
        ink: "#0d2a29",
        teal: "#0a2625",
        lacquer: "#b8351c",
        thanaka: "#e2bd63",
        orbit: "#8ac7d1",
        chalk: "#eef1e6",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
