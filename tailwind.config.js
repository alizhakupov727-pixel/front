/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        
        brand: {
          DEFAULT: '#7B3FE4', 
          dark: '#6225d3',
        },
        bgLight: '#F9FBFB', 
      },
    },
  },
  plugins: [],
}