/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-paper": "#f4efe4",
        "brand-ink": "#161616",
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["ui-serif", "Georgia", "Cambria", "serif"],
      },
      fontSize: {
        base: ["1rem", { lineHeight: "1.6" }],
      },
    },
  },
  plugins: [],
}
