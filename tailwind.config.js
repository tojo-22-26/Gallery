/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode:'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}', // Scan JS, JSX, TS, and TSX files in the src folder
    './public/index.html',],
  theme: {
    extend: {
      scale:{
        90:'.9',
      },
      translate: {
        10: '10px',
      },
    },
  },
  plugins: [],
}

