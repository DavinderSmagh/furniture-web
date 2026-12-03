/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F5F1EA",
        walnut: "#5C4033",
        charcoal: "#242321",
        bronze: "#A78660",
        beige: "#EAE3D8",
      },
    },
  },
  plugins: [],
};
