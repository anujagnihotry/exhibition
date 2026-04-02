import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#f5efe4",
        ink: "#0f172a",
        gold: "#b7791f",
        coral: "#d97757",
        mist: "#efe8db",
        pine: "#1f3a33"
      },
      boxShadow: {
        panel: "0 20px 60px rgba(15, 23, 42, 0.12)"
      },
      fontFamily: {
        display: [
          "Georgia",
          "serif"
        ],
        sans: [
          "ui-sans-serif",
          "system-ui"
        ]
      }
    }
  },
  plugins: []
};

export default config;

