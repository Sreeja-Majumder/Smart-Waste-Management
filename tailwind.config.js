/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#00521F',
        lagoon: '#0B8F25',
        mint: '#DFF2E2',
        leaf: '#04741B',
        sun: '#1DBB4E',
        coral: '#7B7B7B',
        cloud: '#F1F1F1',
        pearl: '#FFFFFF',
        smoke: '#E3E3E3',
        ink: '#171717',
      },
      boxShadow: {
        soft: '0 8px 24px rgba(0, 82, 31, 0.12)',
        glow: '0 12px 28px rgba(11, 143, 37, 0.24)',
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        panel: '8px',
      },
    },
  },
  plugins: [],
}
