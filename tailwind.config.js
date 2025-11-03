/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0ABAB5',
          50: '#E6F9F8',
          100: '#CCF3F1',
          200: '#99E7E3',
          300: '#66DBD5',
          400: '#33CFC7',
          500: '#0ABAB5',
          600: '#089591',
          700: '#06706D',
          800: '#044A48',
          900: '#022524',
        },
        accent: {
          orange: '#FF6B35',
          purple: '#7B2CBF',
          green: '#06D6A0',
          yellow: '#FFD700',
          coral: '#EF476F',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        accent: ['Space Grotesk', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
