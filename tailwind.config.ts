import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#CE2751",
          hover: "#b01e43",
          50: "#fdf2f4",
          100: "#fce7eb",
          200: "#f8ced6",
          300: "#f2a6b4",
          400: "#eb728a",
          500: "#e04263",
          600: "#ce2751", // Base
          700: "#ad1a3e",
          800: "#911836",
          900: "#7a1731",
          950: "#440816",
        },
        secondary: "#FFFFFF",
        "light-custom": "#F8F6F6", // bg-light
        "dark-custom": "#1A0F12", // text-main / bg-dark depending on context, assuming text-main for now.
        // Wait, current globals uses bg-dark: #201216 and text-main #1A0F12 for body text.
        // So I should just name them semantically or keep the current names for compatibility.
        // To be "perfect" I should reuse the names used in page.tsx:
        // bg-light-custom, text-dark-custom, text-muted-custom
        "muted-custom": "#925463",
        border: "#F2E8EB",
        "border-dark": "#3A252A",
        "timeline-line": "#E5D2D6",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "grid-pattern": "radial-gradient(var(--tw-gradient-stops))", // Will customize in CSS or utility
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(0,0,0,0.08)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
