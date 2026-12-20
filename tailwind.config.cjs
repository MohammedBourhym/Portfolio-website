const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-open-sans)", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        mint: {
          100: '#e0fde9',
          200: '#c0fcd4',
          300: '#a0fbbf',
          400: '#80faaa',
          500: '#60f995',
        },
        orange: {
          100: 'rgb(var(--color-orange-100) / <alpha-value>)',
          200: 'rgb(var(--color-orange-200) / <alpha-value>)',
          300: 'rgb(var(--color-orange-300) / <alpha-value>)',
          400: 'rgb(var(--color-orange-400) / <alpha-value>)',
          500: 'rgb(var(--color-orange-500) / <alpha-value>)',
          600: 'rgb(var(--color-orange-600) / <alpha-value>)',
        },
        primary: 'var(--color-primary)',
        'primary-hover': 'var(--color-primary-hover)',
      },
    },
  },
};
