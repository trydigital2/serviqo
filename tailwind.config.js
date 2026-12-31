/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#5146E5',
        secondary: '#3B82F6',
        background: '#F8FAFC',
        surface: '#FFFFFF',
        ink: '#172033',
        success: '#16A34A',
      },
    },
  },
  plugins: [],
};
