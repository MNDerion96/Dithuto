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
        navy: {
          950: "#051b37",
          900: "#08284d",
          800: "#0d3767"
        },
        royal: "#1264ad",
        skybrand: "#2bb5e8",
        mist: "#f4f8fb",
        ink: "#102237"
      },
      fontFamily: {
        sans: ["Inter", "Aptos", "Segoe UI", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "Georgia", "Times New Roman", "serif"]
      },
      boxShadow: {
        premium: "0 30px 80px rgba(5, 27, 55, 0.18)",
        soft: "0 18px 50px rgba(8, 40, 77, 0.12)"
      },
      backgroundImage: {
        "blue-radial": "radial-gradient(circle at top left, rgba(43,181,232,0.35), transparent 32%), linear-gradient(135deg, #051b37 0%, #08284d 48%, #1264ad 100%)"
      }
    }
  },
  plugins: []
};

export default config;
