// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#2563eb',      // A vibrant Blue
        'primary-dark': '#1d4ed8',
        'secondary': '#facc15',    // A striking Yellow for accents
        'dark-bg': '#111827',      // A deep, dark Gray-Blue for the background
        'light-bg': '#1f2937',     // A lighter Gray-Blue for cards/sections
        'text-primary': '#f9fafb', // Clean off-white for primary text
        'text-secondary': '#9ca3af',// Muted gray for secondary text
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
    },
  }, // <--- THIS COMMA WAS MISSING

  plugins: [],
}