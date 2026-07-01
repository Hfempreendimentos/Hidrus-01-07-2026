/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#0078CC',
          50: '#E6F2FB',
          100: '#CCE5F7',
          200: '#99CBEF',
          300: '#66B1E7',
          400: '#3397DF',
          500: '#0078CC',
          600: '#0066B0',
          700: '#004DAC',
          800: '#003880',
          900: '#002154',
        },
        secondary: {
          DEFAULT: '#004DAC',
          50: '#E6EEF9',
          100: '#CCDDF3',
          200: '#99BCE7',
          300: '#669ADB',
          400: '#3379CF',
          500: '#004DAC',
          600: '#003E8A',
          700: '#002E67',
          800: '#001F45',
          900: '#000F22',
        },
        accent: '#1A9EDD',
        hidrus: {
          bg: '#F4F7FA',
          card: '#FFFFFF',
          text: '#101010',
          muted: '#6A6A6A',
          border: '#E6ECF0',
        },
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
        '5xl': '40px',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(0, 120, 204, 0.06)',
        'card-hover': '0 8px 40px rgba(0, 120, 204, 0.14)',
        'hero': '0 20px 80px rgba(0, 0, 0, 0.12)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
