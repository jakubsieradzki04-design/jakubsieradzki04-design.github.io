/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0B0D',
        graphite: '#111318',
        concrete: '#161A21',
        steel: '#1E232C',
        chalk: '#F2F4F7',
        slate: '#A8B1BD',
        tactical: '#D4F542',
        tacticalHover: '#E2FF5E',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
