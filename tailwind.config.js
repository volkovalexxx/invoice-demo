/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        bg: '#0b0b0c',
        text: '#f2f2f2',
        muted: '#8a8d93',
        subtle: '#505153',
        card: '#1f2024',
        card2: '#24262c',
        line: 'rgba(255,255,255,0.06)',
        accent: '#ff9a2e',
        'accent-pressed': '#ea8b24',
        green: '#21c784',
        red: '#e35561',
        'await-bg': '#242527'
      },
      borderRadius: {
        'bybit': '18px'
      }
    },
  },
  plugins: [],
}
