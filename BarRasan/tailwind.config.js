/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#ECFEFF",
          100: "#CFFAFE",
          500: "#0891B2",
          600: "#0E7490",
          700: "#155E75",
          900: "#164E63"
        },
        sand: "#F8F4EA",
        ink: "#0F172A"
      }
    }
  },
  plugins: []
};
