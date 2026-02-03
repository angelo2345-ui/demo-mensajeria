/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9f6',
          100: '#dcf1e9',
          200: '#bae0d6',
          300: '#8ec6b9',
          400: '#63a899',
          500: '#428c7d',
          600: '#327063',
          700: '#2a5a51',
          800: '#254942',
          900: '#223d38',
        }
      }
    },
  },
  plugins: [],
}
