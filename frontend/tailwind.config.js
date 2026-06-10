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
        background: '#0a0b0d',
        surface: '#16181d',
        border: '#2d3139',
        primary: '#3b82f6',
        secondary: '#64748b',
        accent: '#22c55e',
        danger: '#ef4444',
        warning: '#f59e0b',
        muted: '#94a3b8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
