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
          50: '#eef7ff',
          100: '#d9edff',
          500: '#1E88E5',
          600: '#1565C0',
          700: '#0D47A1',
        },
        secondary: {
          500: '#43A047',
          600: '#2E7D32',
        },
        accent: {
          500: '#00BCD4',
          600: '#00838F',
        },
        darkBg: '#0F172A',
        darkCard: '#1E293B',
      },
      fontFamily: {
        arabic: ['Cairo', 'sans-serif'],
        english: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        glassGlow: '0 8px 32px 0 rgba(30, 136, 229, 0.18)',
      }
    },
  },
  plugins: [],
}
