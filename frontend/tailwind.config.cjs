/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#C5A572',
          light: '#D4BC8E',
          dark: '#A68B5B',
        },
        champagne: '#F7F3ED',
        charcoal: '#1A1A1A',
        jet: '#0A0A0A',
        silver: '#A8A8A8',
      },
      animation: {
        'fade-in': 'fadeInUp 0.8s ease-out forwards',
        'fade-in-slow': 'fadeInUp 1s ease-out forwards',
        'hero-reveal': 'heroReveal 1.2s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(32px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        heroReveal: {
          '0%': { opacity: '0', transform: 'scale(1.05)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        kenBurns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
      },
      letterSpacing: {
        luxury: '0.2em',
      },
    },
  },
  plugins: [],
};
