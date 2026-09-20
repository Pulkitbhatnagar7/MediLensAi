/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette - modern digital healthcare
        brand: {
          50: '#eff8ff',
          100: '#dbeffe',
          200: '#bde3fc',
          300: '#91d1fa',
          400: '#5eb4f5',
          500: '#3a96ed',
          600: '#2478e2',
          700: '#1c60cf',
          800: '#1e4fa8',
          900: '#1e4384',
          950: '#172a52',
        },
        teal: {
          50: '#effefb',
          100: '#c7fef5',
          200: '#91fceb',
          300: '#53f5dd',
          400: '#1fe5cb',
          500: '#05c9b3',
          600: '#02a293',
          700: '#068177',
          800: '#0b6762',
          900: '#0e5450',
          950: '#013435',
        },
        navy: {
          900: '#0f172a',
          800: '#1e293b',
          700: '#334155',
        },
        emergency: {
          50: '#fff1f2',
          100: '#ffe4e6',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-gentle': 'pulseGentle 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGentle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
}

