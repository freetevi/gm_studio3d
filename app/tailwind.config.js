/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // paleta herdada do site antigo
        ink: '#0c0d10',
        'ink-soft': '#14161c',
        lime: '#b8f75a',
        'lime-soft': '#d5ff88',
        violet: '#8f57ff',
        cyan: '#00dcff',
        slate: {
          300: '#b2b7c2',
          400: '#8f96a5',
        },
      },
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        bar: '1440px',
      },
      transitionTimingFunction: {
        entrance: 'cubic-bezier(0.16, 1, 0.3, 1)',
        overlay: 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      transitionDuration: {
        600: '600ms',
        900: '900ms',
        1400: '1400ms',
      },
    },
  },
  plugins: [],
}
