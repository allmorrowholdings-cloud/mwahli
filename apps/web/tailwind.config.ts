import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  darkMode: ['class'],
  theme: {
    extend: {
      colors: {
        rose: '#555555', wine: '#242424', petal: '#f0f0f2', blush: '#d9d9dc',
        honey: '#bcbcbc', 'honey-light': '#eeeeee', cream: '#fafafa', ink: '#171717',
        cocoa: '#565656', night: '#101010', sage: '#466451'
      },
      borderRadius: { card: '1.25rem', sheet: '1.75rem' },
      boxShadow: { soft: '0 18px 55px rgb(111 23 58 / .08)' },
      fontFamily: { sans: ['Inter', 'Helvetica Neue', 'Segoe UI', 'Arial', 'sans-serif'], serif: ['Inter', 'Helvetica Neue', 'Segoe UI', 'Arial', 'sans-serif'] }
    }
  },
  plugins: []
} satisfies Config;
