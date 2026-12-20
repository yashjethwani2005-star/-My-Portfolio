/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        sans: ["DM Sans", "sans-serif"],
      },
      colors: {
        ink: "#090b1d",
        violet: "#8b5cf6",
        electric: "#5b8cff",
      },
    },
  },
  plugins: [],
};