/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        hero: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        byte: {
          black: '#070B14',
          dark: '#0D1321',
          charcoal: '#151B2B',
          red: '#EF1A1A',
          yellow: '#FFD200',
          green: '#00B140',
          blue: '#0A74FF',
          orange: '#FF5A1F',
          amber: '#f5a623',
        },
      },
    },
  },
  plugins: [],
};
