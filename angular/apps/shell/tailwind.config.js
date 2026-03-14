/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{ts,html}",
    "../auth-service/src/**/*.{ts,html}",
    "../product-service/src/**/*.{ts,html}",
    "../cart-service/src/**/*.{ts,html}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
