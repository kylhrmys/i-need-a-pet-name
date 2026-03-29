/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "brand-red": "#ed1c24",
        "brand-bg": "#f8f7f3",
      },
    },
  },
  plugins: [],
};
