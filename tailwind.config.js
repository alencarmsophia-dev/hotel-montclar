/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        border: "var(--border)",
        input: "var(--border)",
        ring: "var(--primary)",
        burgundy: {
          600: "#8C1D2C",
          700: "#721623",
          800: "#58101A",
          900: "#3B0A11",
          950: "#24060A",
        },
        espresso: {
          800: "#352019",
          900: "#23140F",
        },
        champagne: "#FBF8F5",
        goldsoft: "#C9A468",
      },
      fontFamily: {
        serif: ['"Instrument Serif"', '"Playfair Display"', "Georgia", "serif"],
        sans: ['"Albert Sans"', '"Inter"', "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
    },
  },
  plugins: [],
};
