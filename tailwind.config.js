/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        cinema: {
          black: '#07070b',
          navy: '#0b0e18',
          surface: '#11121a',
          elevated: '#171923',
          border: 'rgba(255,255,255,0.09)',
          crimson: '#e50914',
          blood: '#9b0c16',
          burgundy: '#3b0b18',
          violet: '#4f2a88',
          gold: '#d8a648',
          goldSoft: '#f2cb7c',
        },
      },
      boxShadow: {
        crimson: '0 0 40px -8px rgba(229, 9, 20, 0.55)',
        gold: '0 0 36px -10px rgba(216, 166, 72, 0.35)',
        card: '0 24px 60px -24px rgba(0, 0, 0, 0.9)',
      },
    },
  },
  plugins: [],
};
