import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bordó: "#7A001F",
        streambe: {
          primary: "#7A001F",
          dark: "#111111",
          light: "#ffffff"
        }
      }
    },
  },
  plugins: [],
};
export default config;
