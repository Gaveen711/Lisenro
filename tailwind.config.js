export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/partials/**/*.html"
  ],
  theme: {
    extend: {
      colors: {
        cream: '#faf6f0',
        sand: '#d4c5b4',
        gold: '#d4a574',
        brown: {
          50: '#fcfaf8',
          200: '#e6d8cd',
          400: '#b8947f',
          700: '#6b4c3a',
          800: '#4a3222',
          900: '#362316',
        }
      },
      fontFamily: {
        body: ['"Crimson Pro"', 'Georgia', 'serif'],
        serif: ['Lora', 'Georgia', 'serif'],
      }
    },
  },
  plugins: [],
}
