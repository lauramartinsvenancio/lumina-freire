/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Sora', 'Plus Jakarta Sans', 'sans-serif'],
        body: ['DM Sans', 'Inter', 'sans-serif'],
        sans: ['DM Sans', 'Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#1a1a2e',
          foreground: '#fafafa',
        },
        accent: {
          DEFAULT: '#f5c842',
          foreground: '#1a1a2e',
        },
        card: {
          DEFAULT: '#ffffff',
          foreground: '#1a1a2e',
        },
        background: '#fafaf7',
        foreground: '#1a1a2e',
        muted: {
          DEFAULT: '#f0efe9',
          foreground: '#7a7a7a',
        },
        destructive: {
          DEFAULT: '#e53e3e',
          foreground: '#fafafa',
        },
        border: '#1a1a2e',
        input: '#1a1a2e',
        ring: '#f5c842',
      },
      borderRadius: {
        artsanal: '1.25rem 0.5rem 1.25rem 0.5rem',
        xl: '0.75rem',
        '2xl': '1rem',
      },
      boxShadow: {
        offset: '4px 4px 0px 0px #1a1a2e',
        'offset-sm': '2px 2px 0px 0px #1a1a2e',
        'offset-accent': '4px 4px 0px 0px #f5c842',
        'offset-white': '4px 4px 0px 0px #ffffff',
      },
    },
  },
  plugins: [],
}
