/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        lantern: {
          red: '#C8102E',
          gold: '#FFB347',
          warm: '#FF8C42',
        },
        wood: {
          dark: '#3E2723',
          light: '#5D4037',
        },
        night: {
          sky: '#0A0E27',
        },
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', 'serif'],
      },
    },
  },
  plugins: [],
};
