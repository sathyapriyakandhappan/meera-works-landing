/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#172F35',
        brand: {
          DEFAULT: '#176B5B',
          dark: '#125548',
        },
        canvas: '#F7F9F5',
        muted: '#516663',
        borderLine: '#D5E2DA',
        paleGreen: '#DDEDE5',
      },
      fontFamily: {
        sans: ['Arial', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
