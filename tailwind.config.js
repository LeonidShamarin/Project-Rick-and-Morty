/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tailwind v3 reads `content`. The old `purge` key is a v2 name that only
  // still worked through a compatibility shim.
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        portal: {
          50: "#f2fbe9",
          200: "#cdeeab",
          400: "#97ce4c",
          500: "#7cb342",
          600: "#5f9130",
        },
        space: {
          700: "#232b3b",
          800: "#1a2030",
          900: "#131826",
          950: "#0d111c",
        },
      },
      fontFamily: {
        display: ["Segoe UI", "system-ui", "sans-serif"],
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-800px 0" },
          "100%": { backgroundPosition: "800px 0" },
        },
      },
      animation: {
        shimmer: "shimmer 1.6s linear infinite",
      },
    },
  },
  plugins: [],
};
