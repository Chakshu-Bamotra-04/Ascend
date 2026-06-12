/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a14',
        surface: '#11111d',
        border: '#1f1f2e',
        primary: { DEFAULT: '#8b5cf6', 600: '#7c3aed' },
        accent: { DEFAULT: '#3b82f6' },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(139,92,246,0.5)',
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg,#8b5cf6 0%,#3b82f6 100%)',
        'grad-radial': 'radial-gradient(ellipse at top, rgba(139,92,246,0.18), transparent 60%)',
      },
    },
  },
  plugins: [],
};
