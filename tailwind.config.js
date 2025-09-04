/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ['./src/app/**/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: ' #FF7A00',
        accent: '#5A00FF',
        background: '#1B0F2B',
        surface: '#2C1A3A',
        textPrimary: '#FFFFFF',
        textSecondary: '#B8AFCF',
        borderStroke: '#FFB86B',
        disabled: '#55516D',
        particleGlow: '#FFD700',
      },
    },
  },
  plugins: [],
};
