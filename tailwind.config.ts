import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#0d9488",
          secondary: "#f0f4f8",
          dark: "#030712",
          light: "#f9fafb",
        },
      },
    },
  },
  plugins: [],
};

export default config;
