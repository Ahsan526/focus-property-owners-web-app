/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        focusNavy: "#001d3d",
        focusAccent: "#f41c44",
        focusBg: "#f5f7fb",
      },
    },
  },
  plugins: [],
};
