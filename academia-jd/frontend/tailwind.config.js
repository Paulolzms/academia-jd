/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#FFD700",     // Amarelo
        secondary: "#ff0000",   // Vermelho
        dark: "#111111",        // Preto
      },
      
      fontFamily: {
        heading: ['Anton', 'sans-serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}