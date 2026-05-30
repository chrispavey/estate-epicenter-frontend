import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fdfbf0',
          100: '#faf4d3',
          200: '#f5e99f',
          300: '#eed86b',
          400: '#e6c43e',
          500: '#d4a916',
          600: '#b88a0f',
          700: '#8e670d',
          800: '#6b4e10',
          900: '#4d3910',
        },
        dark: {
          50:  '#f6f6f7',
          100: '#e1e2e6',
          200: '#c3c5cd',
          300: '#9699a8',
          400: '#6e7285',
          500: '#525668',
          600: '#3f4257',
          700: '#2d3049',
          800: '#1a1c2e',
          900: '#0e0f1a',
          950: '#07080f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gold-gradient': 'linear-gradient(135deg, #d4a916 0%, #e6c43e 50%, #b88a0f 100%)',
      },
      boxShadow: {
        'gold': '0 0 20px rgba(212, 169, 22, 0.15)',
        'gold-lg': '0 0 40px rgba(212, 169, 22, 0.2)',
        'dark': '0 4px 24px rgba(0, 0, 0, 0.4)',
        'dark-lg': '0 8px 48px rgba(0, 0, 0, 0.6)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'shimmer': 'shimmer 2s infinite',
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
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
export default config
