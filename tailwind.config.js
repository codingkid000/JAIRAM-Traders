/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
<<<<<<< HEAD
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
=======
      colors: {
        brand: {
          50: '#f3f7ee',
          100: '#e3ecd6',
          200: '#c8d9ae',
          300: '#a6bf7d',
          400: '#84a352',
          500: '#66873a',
          600: '#4f6b2c',
          700: '#3e5425',
          800: '#344522',
          900: '#2c3a20',
          950: '#161f0e',
        },
        cream: {
          50: '#fdfcf8',
          100: '#faf6ea',
          200: '#f4ecd0',
          300: '#ebdda9',
          400: '#dfc777',
          500: '#d4b04f',
        },
        earth: {
          400: '#a87c4f',
          500: '#8a5f3b',
          600: '#6f4a2c',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
<<<<<<< HEAD
        'float': 'float 6s ease-in-out infinite',
        'slide-in': 'slideIn 0.5s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
=======
        'slow-zoom': 'slowZoom 20s ease-in-out infinite alternate',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
<<<<<<< HEAD
=======
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
<<<<<<< HEAD
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
=======
      },
      boxShadow: {
        soft: '0 4px 24px -8px rgba(60, 70, 35, 0.18)',
        card: '0 12px 40px -12px rgba(60, 70, 35, 0.22)',
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
      },
    },
  },
  plugins: [],
};
