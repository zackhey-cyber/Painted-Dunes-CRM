import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        dune: {
          50: "#faf8f5",
          100: "#f2ede6",
          200: "#e4d9ca",
          300: "#d4c2a8",
          400: "#c4a884",
          500: "#b8926a",
          600: "#a87d52",
          700: "#8c6544",
          800: "#73523a",
          900: "#5f4532",
          950: "#332318",
        },
        sage: {
          400: "#9cb89a",
          500: "#7a9a76",
          600: "#5c7d58",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
