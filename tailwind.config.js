/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        mks: {
          green: '#006032',
          gold: '#FCC300',
        },
        opponent: '#4B5563',
      },
    },
  },
  plugins: [],
}
