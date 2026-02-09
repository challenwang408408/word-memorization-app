/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F7F7F5',
        surface: '#FFFFFF',
        text: {
          primary: '#2D3748',
          secondary: '#718096',
        },
        fsrs: {
          again: '#FEB2B2',
          hard: '#FBD38D',
          good: '#9AE6B4',
          easy: '#81E6D9',
        },
        brand: {
          adult: '#4A5568',
          child: '#63B3ED',
          ai: '#9F7AEA',
        }
      },
      fontFamily: {
        serif: ['Merriweather', 'Lora', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        round: ['Nunito', 'Quicksand', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'scale-in': 'scaleIn 0.3s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
