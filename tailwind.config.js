/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'media',
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'Segoe UI',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      letterSpacing: {
        'apple-tight': '-0.02em',
        'apple-wide': '0.08em',
      },
      colors: {
        'bg-primary': 'var(--bg-primary)',
        'bg-secondary': 'var(--bg-secondary)',
        'bg-tertiary': 'var(--bg-tertiary)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        accent: 'var(--accent)',
        'accent-light': 'var(--accent-light)',
        'accent-teal': 'var(--accent-teal)',
        'accent-orange': 'var(--accent-orange)',
        separator: 'var(--border)',
        destructive: 'var(--destructive)',
      },
      borderColor: {
        DEFAULT: 'var(--border)',
        separator: 'var(--border)',
      },
      borderRadius: {
        '4xl': '20px',
      },
    },
  },
  plugins: [],
};
