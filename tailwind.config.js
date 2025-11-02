/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        'surface-dark': 'rgba(17, 24, 39, 0.88)',
        'surface-card': 'rgba(30, 41, 59, 0.95)',
        'brand-purple': '#7c3aed',
        'brand-purple-light': '#c084fc',
        'brand-indigo': '#312e81',
        'brand-blue': '#38bdf8',
        'brand-text': '#e2e8f0',
      },
      boxShadow: {
        brand: '0 35px 70px -55px rgba(124, 58, 237, 0.55)',
        panel: '0 35px 70px -55px rgba(124, 58, 237, 0.4)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, rgba(30, 41, 59, 0.92), rgba(17, 24, 39, 0.95))',
        'landing-gradient': 'linear-gradient(140deg, rgba(30, 27, 75, 0.92), rgba(17, 24, 39, 0.94))',
      },
      maxWidth: {
        layout: '760px',
        shell: '1024px',
      },
    },
  },
  plugins: [],
}
