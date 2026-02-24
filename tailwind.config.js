/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        madrasa: {
          deepGreen: '#064e3b',
          emerald: '#10b981',
          gold: '#f59e0b',
          sand: '#fef3c7',
        },
      },
      fontFamily: {
        bangla: ['Hind Siliguri', 'Kalpurush', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
