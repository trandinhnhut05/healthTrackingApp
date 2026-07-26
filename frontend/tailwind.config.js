/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#080b11",
        surface: "rgba(17, 22, 34, 0.75)",
        surfaceHover: "rgba(28, 35, 52, 0.85)",
        primaryGlow: "rgba(99, 102, 241, 0.4)",
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
