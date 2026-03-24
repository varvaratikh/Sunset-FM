import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "#fff8ee",
        shell: "#fff3dd",
        ink: "#132238",
        midnight: "#122033",
        clementine: "#ff7a18",
        ember: "#ffb64d",
        lagoon: "#0f766e",
        aqua: "#57d9d5",
        mist: "#dff7f5"
      },
      fontFamily: {
        sans: ["var(--font-manrope)"],
        display: ["var(--font-syne)"]
      },
      boxShadow: {
        soft: "0 20px 70px rgba(18, 32, 51, 0.10)",
        card: "0 24px 60px rgba(18, 32, 51, 0.14)",
        glow: "0 0 0 1px rgba(255,255,255,0.55), 0 24px 70px rgba(18, 32, 51, 0.16)"
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(19,34,56,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(19,34,56,0.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
