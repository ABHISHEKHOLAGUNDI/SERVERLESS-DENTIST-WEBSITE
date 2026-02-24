/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        clay: {
          bg: '#dcebf5',
          card: '#f1f5f9',
          primary: '#5eead4', // Teal 300
          accent: '#c084fc',  // Purple 400
          text: '#475569',    // Slate 600
        }
      },
      fontFamily: {
        sans: ['Nunito', 'Quicksand', 'sans-serif'],
      },
      boxShadow: {
        'clay-outer': '8px 8px 16px 0px rgba(163,177,198,0.6)',
        'clay-inner': '-8px -8px 16px 0px rgba(255,255,255,0.8)',
        'clay-inset': 'inset 4px 4px 8px 0px rgba(163,177,198,0.6), inset -4px -4px 8px 0px rgba(255,255,255,0.8)',
      },
      borderRadius: {
        'clay': '2rem',
      }
    },
  },
  plugins: [],
}
