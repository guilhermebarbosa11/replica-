/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0f0f0f',
          card: '#1c1c1c',
          hover: '#2d2d2d',
          border: '#2d2d2d',
        }
      }
    },
  },
  plugins: [],
}