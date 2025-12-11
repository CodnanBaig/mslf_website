/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: "#800020",
        gold: "#D4AF37",
        ivory: "#FFFFF0",
        "sage-green": "#9CAF88",
        "warm-beige": "#F5F5DC",
        "deep-maroon": "#5C0A2C",
        "antique-gold": "#C9A961",
        cream: "#FFF8E7",
        terracotta: "#E07A5F",
        background: "#FFFFF0",
        foreground: "#2C1810",
      },
      fontFamily: {
        heading: ["var(--font-noto-serif-devanagari)", "serif"],
        body: ["var(--font-eb-garamond)", "serif"],
      },
    },
  },
  plugins: [],
};
