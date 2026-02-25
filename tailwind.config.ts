import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        olive: {
          50: "#f5f6f3",
          100: "#e7eadf",
          200: "#cfd6bf",
          300: "#b3bf97",
          400: "#96a76f",
          500: "#7b8f55",
          600: "#607143",
          700: "#4a5734",
          800: "#354026",
          900: "#232b18",
          950: "#151b10"
        }
      }
    }
  },
  plugins: []
} satisfies Config;
