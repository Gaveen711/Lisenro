/** @type {import('tailwindcss').Config} */
export default {
  // ============================================
  // CONTENT PATHS
  // Tell Tailwind where to look for class names
  // ============================================
  content: [
    "./index.html",
    "./src/**/*.{html,js,css}"
  ],

  // ============================================
  // THEME CUSTOMIZATION
  // Add your custom colors, fonts, etc.
  // ============================================
  theme: {
    extend: {
      // ================================
      // CUSTOM COLORS
      // Your brand colors for the cake shop
      // ================================
      colors: {
        // Cream background color
        cream: '#faf8f5',

        // Sand/beige accent color
        sand: '#e8dfd4',

        // Brown shades (primary brand color)
        brown: {
          50: '#f5ebe0',   // Lightest brown
          100: '#e8dfd4',
          200: '#d4c5b4',
          300: '#c4b5a4',
          400: '#b8865f',
          500: '#a67c5a',
          600: '#8b6849',
          700: '#5a4a3f',
          800: '#3a2f28',
          900: '#2a211c',  // Darkest brown
        },

        // Gold accent color
        gold: '#d4a574',
      },

      // ================================
      // CUSTOM FONTS
      // Google Fonts used in the site
      // ================================
      fontFamily: {
        serif: ['Lora', 'Georgia', 'serif'],           // For headings
        body: ['Crimson Pro', 'Georgia', 'serif'],     // For body text
      },

      // ================================
      // CUSTOM SPACING (Optional)
      // Add if you need specific spacing
      // ================================
      // spacing: {
      //   '128': '32rem',
      // },

      // ================================
      // CUSTOM ANIMATIONS (Optional)
      // Add more animations if needed
      // ================================
      // animation: {
      //   'spin-slow': 'spin 3s linear infinite',
      // },
    },
  },

  // ============================================
  // PLUGINS
  // Add Tailwind plugins here if needed
  // ============================================
  plugins: [
    // Examples:
    // require('@tailwindcss/forms'),
    // require('@tailwindcss/typography'),
  ],
}