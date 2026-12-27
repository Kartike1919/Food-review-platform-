import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
    './context/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF4D4F',
          50:  '#FFF1F1',
          100: '#FFE0E0',
          200: '#FFC2C2',
          300: '#FF9496',
          400: '#FF6F71',
          500: '#FF4D4F',
          600: '#E63436',
          700: '#C01E20',
          800: '#9A1718',
          900: '#741213',
        },
        secondary: {
          DEFAULT: '#FF7043',
          50:  '#FFF3EF',
          100: '#FFE4DA',
          200: '#FFC4AE',
          300: '#FF9E80',
          400: '#FF7A5A',
          500: '#FF7043',
          600: '#E85525',
          700: '#C43A12',
          800: '#9E2E0D',
          900: '#7A240A',
        },
        accent: {
          DEFAULT: '#FACC15',
          50:  '#FEFCE8',
          100: '#FEF9C3',
          200: '#FEF08A',
          300: '#FDE047',
          400: '#FACC15',
          500: '#EAB308',
          600: '#CA8A04',
          700: '#A16207',
          800: '#854D0E',
          900: '#713F12',
        },
        background: '#F9FAFB',
        card: '#FFFFFF',
        'text-primary':   '#1F2937',
        'text-secondary': '#6B7280',
        'text-muted':     '#9CA3AF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card:         '0 1px 12px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.14)',
        primary:      '0 4px 14px rgba(255,77,79,0.35)',
        hero:         '0 20px 60px rgba(0,0,0,0.3)',
      },
      borderRadius: {
        xl:   '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.5rem',
      },
      animation: {
        'fade-in':  'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        shimmer:    'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { transform: 'translateY(24px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',    opacity: '1' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
