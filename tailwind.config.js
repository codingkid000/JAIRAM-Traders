/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['Sora', 'system-ui', 'sans-serif'],
      },
      colors: {
        forest: {
          50: '#f0f7f0',
          100: '#dcecdc',
          200: '#bcd8bd',
          300: '#8fbd92',
          400: '#5e9b63',
          500: '#3e7b43',
          600: '#2d6232',
          700: '#244f29',
          800: '#1e3f23',
          900: '#18331d',
        },
        earth: {
          50: '#faf6f0',
          100: '#f3e9d8',
          200: '#e6d2b4',
          300: '#d4b384',
          400: '#c0945a',
          500: '#a87a3f',
          600: '#8c6234',
          700: '#6f4e2e',
          800: '#583f29',
          900: '#473322',
        },
        cream: {
          50: '#fefdf9',
          100: '#fdf9ef',
          200: '#faf0d9',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'slide-in': 'slideIn 0.5s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};
