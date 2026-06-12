/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        kanit: ['Kanit', 'sans-serif'],
      },
      colors: {
        rose: {
          blush: '#FFF5F7',
          soft: '#FCE4EC',
          mid: '#E8749A',
          deep: '#C2185B',
          dark: '#880E4F',
        },
        plum: {
          light: '#F3E5F5',
          mid: '#9C27B0',
          dark: '#4A148C',
        },
      },
    },
  },
  plugins: [],
}
