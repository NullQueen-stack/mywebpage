/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B2436',
          950: '#071824',
          900: '#0B2436',
          800: '#10334C',
          700: '#164263',
        },
        brand: {
          DEFAULT: '#1B6FB8',
          50: '#EAF4FC',
          100: '#CFE6F8',
          200: '#9FCCF1',
          300: '#6FB2E9',
          400: '#3F98E2',
          500: '#1B6FB8',
          600: '#155A96',
          700: '#104674',
          800: '#0B3252',
          900: '#061E30',
        },
        signal: {
          DEFAULT: '#F2660D',
          50: '#FEF1E8',
          100: '#FDDCC2',
          200: '#FBBE8A',
          300: '#F99F52',
          400: '#F6820F',
          500: '#F2660D',
          600: '#C6510A',
          700: '#993D08',
          800: '#6C2B06',
          900: '#401903',
        },
        steel: {
          50: '#F5F7FA',
          100: '#E8ECF1',
          200: '#D3DAE3',
          300: '#AEBAC9',
          400: '#8697AB',
          500: '#647289',
          600: '#4C5A70',
          700: '#3A4658',
          800: '#28313F',
          900: '#181E27',
        },
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'blueprint-grid': 'linear-gradient(rgba(27,111,184,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(27,111,184,0.08) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '40px 40px',
      },
      clipPath: {
        angled: 'polygon(0 0, 100% 0, 100% 92%, 0 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
