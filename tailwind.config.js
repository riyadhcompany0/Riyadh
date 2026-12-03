/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#4A2472',
          'purple-deep': '#351852',
          lavender: '#9B7ED9',
          yellow: '#FFC93C',
          orange: '#FF8A3D',
          coral: '#FF6B6B',
          cream: '#FDF6EC',
          ink: '#4A2472',
          whatsapp: '#25D366',
        },
      },
      fontFamily: {
        sans: ['Cairo', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        latin: ['Plus Jakarta Sans', 'Cairo', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 45px -28px rgba(74, 36, 114, 0.28)',
        lift: '0 26px 60px -30px rgba(74, 36, 114, 0.35)',
        card: '0 14px 36px -20px rgba(155, 126, 217, 0.45)',
        fab: '0 14px 34px -10px rgba(37, 211, 102, 0.55)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      maxWidth: {
        shell: '78rem',
      },
    },
  },
  plugins: [],
}
