/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2D5A7B',
        secondary: '#4A7BA7',
      },
      backgroundImage: {
        'login-bg': 'linear-gradient(135deg, #e5eef7 0%, #d4e4f0 100%)',
      }
    },
  },
  plugins: [],
}
