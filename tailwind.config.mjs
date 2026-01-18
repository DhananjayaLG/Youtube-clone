/** @type {import('tailwindcss').Config} */
export default {
  // “content” is optional with @tailwindcss/vite — it auto-scans your src folder
  theme: {
    extend: {
      colors: {
        // optional: add custom theme colors
        youtubeGray: '#202020',
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar')({ nocompatible: true }), // ✅ scrollbar plugin
  ],
}
