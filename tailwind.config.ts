import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#071628",
          900: "#0c2340",
          800: "#143456",
          700: "#1d4a73",
        },
        paper: "#f6f3ec",
        ink: "#142033",
        tide: "#1f6f8b",
        gold: "#9a7840",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px rgba(12, 35, 64, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
