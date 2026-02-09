/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'media',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--background) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        primary: "rgb(var(--text-primary) / <alpha-value>)",
        secondary: "rgba(var(--text-secondary-rgb), 0.6)",
        tertiary: "rgba(var(--text-secondary-rgb), 0.3)",
        brand: {
          DEFAULT: "#007AFF",
          foreground: "#FFFFFF",
        },
        success: "#34C759",
        warning: "#FF9500",
        error: "#FF3B30",
        theme: {
          adult: {
            DEFAULT: "#6366F1",
            light: "#E0E7FF",
            stroke: "#6366F1",
          },
          child: {
            DEFAULT: "#F97316",
            light: "#FFEDD5",
            stroke: "#F97316",
          },
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Text",
          "SF Pro Display",
          "Helvetica Neue",
          "PingFang SC",
          "Hiragino Sans GB",
          "Microsoft YaHei",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      spacing: {
        'card': '32px',
        'section': '48px',
      },
      borderRadius: {
        '3xl': '24px',
        '4xl': '32px',
      },
      boxShadow: {
        'card': '0 10px 40px -10px rgba(0, 0, 0, 0.1)',
        'card-dark': '0 10px 40px -10px rgba(0, 0, 0, 0.5)',
        'card-hover': '0 20px 50px -15px rgba(0, 0, 0, 0.15)',
        'glass': 'inset 0 0 0 1px rgba(255, 255, 255, 0.5), 0 10px 40px -10px rgba(0, 0, 0, 0.1)',
        'glass-dark': 'inset 0 0 0 1px rgba(255, 255, 255, 0.1), 0 10px 40px -10px rgba(0, 0, 0, 0.5)',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      transitionDuration: {
        'tap': '100ms',
        'flip': '600ms',
      },
      animation: {
        'bounce-subtle': 'bounce-subtle 0.4s ease-out',
        'scale-tap': 'scale-tap 0.1s ease-out',
      },
      keyframes: {
        'bounce-subtle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        'scale-tap': {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
