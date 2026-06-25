export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: '#071021',
          mid: '#0a1833',
          neon: '#38bdf8',
          accent: '#60a5fa'
        }
      },
      boxShadow: {
        glass: '0 10px 40px rgba(8, 16, 41, 0.45)'
      }
    }
  },
  plugins: []
}
