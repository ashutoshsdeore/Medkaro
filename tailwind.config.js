/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",      // if you use App Router (Next 13+)
    "./pages/**/*.{ts,tsx,js,jsx}",    // if you use Pages Router
    "./components/**/*.{ts,tsx,js,jsx}",
  ],
  theme: { extend: {} },
  plugins: [],
}
