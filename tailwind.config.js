/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#14243A',
          light: '#1D3250',
          dark: '#0D1829',
        },
        pro: {
          DEFAULT: '#2367A5',
          light: '#2F7FBC',
          dark: '#1A4E7E',
        },
        aqua: {
          DEFAULT: '#20B8B0',
          light: '#4FCFC8',
          dark: '#178B85',
        },
        charcoal: '#263445',
        mist: '#F4F7FA',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
      maxWidth: {
        content: '72rem',
      },
      boxShadow: {
        card: '0 1px 3px rgba(20, 36, 58, 0.08), 0 8px 24px rgba(20, 36, 58, 0.06)',
        'card-hover': '0 4px 12px rgba(20, 36, 58, 0.12), 0 16px 40px rgba(20, 36, 58, 0.12)',
      },
    },
  },
  plugins: [],
};
