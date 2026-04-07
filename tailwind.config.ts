import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0d1117",
        mist: "#dbe7ff",
        accent: "#8ad4c1",
        gold: "#f4c56a",
        slate: "#101826"
      },
      boxShadow: {
        glow: "0 20px 80px rgba(138, 212, 193, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;

