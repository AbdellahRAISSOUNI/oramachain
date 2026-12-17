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
        primary: '#FFFFFF',
        secondary: '#F8F9FB',
        accent1: '#32C8CD',
        accent2: '#2A3FFB',
        accent3: '#9747FF',
        text: '#1A1A2E',
        shadow: 'rgba(0,0,0,0.05)',
        ink: { DEFAULT: '#17142B', 900: '#120E2A', 800: '#1B1638', 600: '#3B3752', 400: '#6C6880', 300: '#8A8698' },
        violet: { DEFAULT: '#6B46F5', 600: '#5B37E6', 50: '#F1EDFF', 100: '#E6DFFF' },
        lagoon: { DEFAULT: '#1FA9AC', 400: '#2EC4C6', 50: '#E3F7F7' },
        amber: { DEFAULT: '#C77A12', 400: '#F0A23B', 50: '#FDF1DF' },
        page: '#F5F5F8',
      },
      fontFamily: {
        sans: ['var(--font-satoshi)', 'var(--font-general-sans)', 'sans-serif'],
        display: ['var(--font-clash-display)', 'var(--font-satoshi)', 'sans-serif'],
        mono: ['var(--font-neue-montreal)', 'monospace'],
        tight: ['var(--font-tight)', 'var(--font-general-sans)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
} 