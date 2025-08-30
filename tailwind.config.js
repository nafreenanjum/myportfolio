// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         neonPink: "#ff00ff",
//         neonBlue: "#00f0ff",
//       },
//       boxShadow: {
//         neon: "0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 40px #ff00ff",
//       },
//     },
//   },
//   plugins: [],
// }


// tailwind.config.js
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        neonPink: "#ff4ecd",
        neonBlue: "#00f0ff",
        neonPurple: "#9b5de5",
        neonTeal: "#00f5d4",
      },
      backgroundImage: {
        gradientRadial: "radial-gradient(circle, var(--tw-gradient-stops))",
        gradientConic:
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
}
