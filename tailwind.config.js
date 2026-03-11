/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Professional Dark Theme Colors
        navy: {
          light: '#1e293b',
          dark: '#0f172a',
          DEFAULT: '#020617',
        },
      },
    },
  },
  plugins: [],
}