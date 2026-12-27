/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
  extend: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      display: ['Inter', 'system-ui', 'sans-serif'],
    },
    colors: {
      ink: {
        900: '#102D25',
        800: '#183C32',
        700: '#25493F',
        600: '#36564C',
        500: '#586C62',
      },
      paper: {
        50: '#FAF8F2',
        100: '#E9F1E9',
        200: '#DCE5DC',
      },
      vote: {
        500: '#237A57',
        600: '#195D43',
        400: '#A8C3AE',
      },
      accent: {
        500: '#906019',
        400: '#D99A32',
      }
    },
  },
},
  darkMode: 'class',
  plugins: [],
}