/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0d9488',
        'primary-dark': '#0f766e',
        secondary: '#0f172a',
        accent: '#f59e0b',
        'accent-hover': '#d97706',
      },
      fontFamily: {
        sans: ['Segoe UI', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px rgba(15, 23, 42, 0.07)',
      },
    },
  },
  plugins: [],
}
