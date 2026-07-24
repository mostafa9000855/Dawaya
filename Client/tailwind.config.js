/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#eef7ff',
          100: '#d9edff',
          200: '#b3dbff',
          300: '#76bfff',
          400: '#38a0ff',
          500: '#1E88E5',
          600: '#1565C0',
          700: '#0D47A1',
          800: '#0a3580',
          900: '#082766',
          950: '#041440',
        },
        secondary: {
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#43A047',
          600: '#2E7D32',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        accent: {
          50:  '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#00BCD4',
          600: '#00838F',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
          950: '#0a2d36',
        },
        darkBg:   '#0F172A',
        darkCard: '#1E293B',
      },
      fontFamily: {
        arabic:  ['Cairo', 'sans-serif'],
        english: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        glass:     '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        glassGlow: '0 8px 32px 0 rgba(30, 136, 229, 0.18)',
      },
      keyframes: {
        'fade-in': {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          '0%':   { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%':   { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'spin-slow': {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'pulse-ring': {
          '0%':   { transform: 'scale(0.85)', boxShadow: '0 0 0 0 rgba(30, 136, 229, 0.7)' },
          '70%':  { transform: 'scale(1)',    boxShadow: '0 0 0 10px rgba(30, 136, 229, 0)' },
          '100%': { transform: 'scale(0.85)', boxShadow: '0 0 0 0 rgba(30, 136, 229, 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-in':    'fade-in 0.4s ease-out both',
        'fade-up':    'fade-up 0.5s ease-out both',
        'slide-in':   'slide-in 0.4s ease-out both',
        'scale-in':   'scale-in 0.3s ease-out both',
        'spin-slow':  'spin-slow 3s linear infinite',
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float':      'float 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
