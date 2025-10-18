/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This scans all your project files for Tailwind classes
  ],
  theme: {
    extend: {
      colors: {
        'brand-green': '#084F3F',
        'brand-beige': '#E6DDC4',
        'brand-gold': '#B79148',
        'brand-navy': '#132F41',
      },
      fontFamily: {
        // You can also define custom fonts here if you want
        // sans: ['Inter', 'sans-serif'], 
      },
    },
  },
  plugins: [],
}