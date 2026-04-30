/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      colors: {
        happy: { light: '#FFD93D', dark: '#F4A261', DEFAULT: '#FF6B6B' },
        stressed: { light: '#A8EDEA', dark: '#5C9EAD', DEFAULT: '#4ECDC4' },
        lazy: { light: '#C3B1E1', dark: '#9B72CF', DEFAULT: '#7B5EA7' },
        energetic: { light: '#F9A8D4', dark: '#F472B6', DEFAULT: '#EF4444' },
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
