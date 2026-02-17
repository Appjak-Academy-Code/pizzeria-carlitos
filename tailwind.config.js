/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-red': '#E41E26',
        'brand-yellow': '#FDC500',
        'brand-orange': '#F5821F',
        'brand-dark': '#121212',
        'brand-gray': '#2C2C2C',
      },
      fontFamily: {
        'display': ['Titan One', 'cursive'],
        'body': ['Nunito', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
