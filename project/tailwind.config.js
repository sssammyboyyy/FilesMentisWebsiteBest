/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#1e40af',
          violet: '#7c3aed',
        },
        accent: {
          gold: '#f59e0b',
        },
        success: '#22c55e',
        error: '#ef4444',
        neutral: {
          100: '#f5f5f5',
          800: '#1f2937',
          900: '#111827',
        },
        light: {
          background: '#f8f9fa',
        },
      },
      spacing: {
        xs: '0.25rem',
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem',
        '2xl': '3rem',
        '3xl': '4rem',
      },
      lineHeight: {
        relaxed: '1.6',
        loose: '1.8',
      },
    },
  },
  plugins: [],
};
