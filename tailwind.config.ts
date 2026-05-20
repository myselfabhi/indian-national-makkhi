import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#06070b",
          800: "#0b0c12",
          700: "#11131c",
          600: "#1a1d2a",
        },
        // Tricolor — party identity
        saffron: {
          DEFAULT: "#FF9933",
          50: "#FFF3E5",
          100: "#FFE1BF",
          200: "#FFC98E",
          300: "#FFB05E",
          400: "#FFA047",
          500: "#FF9933",
          600: "#E07720",
          700: "#B85A14",
        },
        khadi: {
          DEFAULT: "#F4EFE6",
          100: "#FAF7F1",
          200: "#F4EFE6",
          300: "#E8DEC9",
        },
        india: {
          green: "#138808",
          50: "#E6F4E4",
          100: "#C2E4BD",
          200: "#92CE8B",
          300: "#5DB554",
          400: "#2E9F26",
          500: "#138808",
          600: "#0F6E07",
          700: "#0B5505",
        },
        ashoka: "#000080",
        // legacy iridescent kept just for the Makkhi symbol shimmer
        iridescent: {
          green: "#5cffb0",
          teal: "#1de9b6",
          purple: "#9d4edd",
          violet: "#5a189a",
          blue: "#3a86ff",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "ui-serif", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      animation: {
        "wing-buzz": "wing-buzz 0.05s linear infinite",
        "float-slow": "float-slow 6s ease-in-out infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
        "marquee": "marquee 35s linear infinite",
        "spin-slow": "spin 24s linear infinite",
      },
      keyframes: {
        "wing-buzz": {
          "0%, 100%": { transform: "scaleY(1)" },
          "50%": { transform: "scaleY(0.2)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
