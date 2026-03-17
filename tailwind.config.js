/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981', // Emerald 500
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        dark: {
          900: '#09090b', // Zinc 950
          800: '#18181b', // Zinc 900
          700: '#27272a', // Zinc 800
          600: '#3f3f46', // Zinc 700
          500: '#71717a', // Zinc 500
          400: '#a1a1aa', // Zinc 400
          300: '#d4d4d8', // Zinc 300
          200: '#e4e4e7', // Zinc 200
          100: '#f4f4f5', // Zinc 100
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}