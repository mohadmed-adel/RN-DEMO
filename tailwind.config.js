/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [
    require("nativewind/preset"),
  ],
  safelist: ["text-primary", "bg-secondary"],
  theme: {
    extend: {
      colors: {
        primary: "#030014",
        secondary: "#151312",
        light: {
          100 : '#D6C6FF',
          200: '#A8B8FF',
          300: '#8069FF',
          400: '#5842FF',
          500: '#301BFF',
          600: '#0804E5',
          700: '#0603B4',
          800: '#050283',
          900: '#030152',
        },
        dark: {
          100: '#1D1B1B',
          200: '#161414',
          300: '#0F0D0D',
          400: '#080606',
          500: '#010001',
        },
       
      },
    },
  },
  plugins: [],
}

