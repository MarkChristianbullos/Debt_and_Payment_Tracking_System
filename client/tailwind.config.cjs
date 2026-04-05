/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'navy-bg': '#0F172A',
        'slate-card': '#1E293B',
        'clean-white': '#F8FAFC',
        'muted-gray': '#94A3B8',
        'sky-accent': '#38BDF8',
      }
    },
  },
  plugins: [],
}
