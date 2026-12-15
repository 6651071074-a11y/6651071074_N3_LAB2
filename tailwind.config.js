import colors from 'tailwindcss/colors'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      screens: {
        // Desktop bắt đầu sau 1024px đúng theo yêu cầu LAB2.
        desktop: '1025px',
      },
      colors: {
        // C = 1 -> Emerald (#059669 = brand-600). Dùng brand-700 cho chữ/nút để đạt tương phản AA.
        brand: colors.emerald,
      },
    },
  },
  plugins: [],
}
