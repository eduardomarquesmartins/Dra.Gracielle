/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './script.js'],
  theme: {
    extend: {
      colors: {
        brand: {
          royal: '#014B91',
          cerulean: '#0178BE',
          navy: '#0A223D',
          mist: '#F5F8FC',
          tint: '#EBF2FA',
          border: '#DCE5F0',
        },
        ink: {
          heading: '#0D1B2A',
          body: '#334155',
          muted: '#475569',
          subtle: '#94A3B8',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
