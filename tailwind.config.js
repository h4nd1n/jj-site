/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Добавьте пользовательские шрифты при необходимости, пока используем Inter.
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: "#1a1a1a", // Тёмный насыщенный цвет для "архитектурного" стиля
        secondary: "#64748b", // Приглушённый серо-синий
        accent: "#d4af37", // Золото/Бронза для премиального ощущения
      }
    },
  },
  plugins: [],
}
