/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0f172a', /* slate-900 */
        card: '#1e293b', /* slate-800 */
        primary: '#38bdf8', /* sky-400 */
        accent: '#10b981', /* emerald-500 */
        muted: '#94a3b8', /* slate-400 */
      }
    },
  },
  plugins: [],
}
