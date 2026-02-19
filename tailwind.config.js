/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // React ke sare components
  ],
  theme: {
    extend: {
      colors: {
        primary: "#c41e3e",
        secondary: "#f8f0e3",
        accent: "#1e38a8",
        dark: "#1f2937",
      },
    },
  },
  plugins: [],
};
