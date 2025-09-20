/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'college-blue': '#1e40af',
        'college-gold': '#f59e0b',
        'college-dark': '#1f2937',
      },
      fontFamily: {
        'college': ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

