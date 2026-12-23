/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#e8f6fc',
          100: '#cdecf8',
          500: '#1a97cb',
          600: '#1a97cb',
          700: '#147aa5',
        },
        accent: {
          300: '#dc93c4',
          500: '#97326c',
          600: '#7b2757',
        },
        highlight: {
          400: '#ecf064',
        },
        slateink: {
          950: '#000000',
          900: '#000000',
          700: '#374151',
          500: '#6b7280',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
