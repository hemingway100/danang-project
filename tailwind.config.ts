import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#FF6B35",
          hover: "#E55A27",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#1A936F",
          foreground: "#FFFFFF",
        },
        neutral: "var(--background)",
        dark: "var(--foreground)",
        gray: {
          100: "#F5F4F1",
          200: "#E7E5E0",
          400: "#A8A49D",
          600: "#6B6760",
        },
        danger: "#E53E3E",
        success: "#38A169",
      },
      fontFamily: {
        sans: ["Pretendard", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: ["28px", { lineHeight: "1.3", fontWeight: "700" }],
        heading: ["20px", { lineHeight: "1.4", fontWeight: "600" }],
        sub: ["16px", { lineHeight: "1.5", fontWeight: "500" }],
        body: ["15px", { lineHeight: "1.6", fontWeight: "400" }],
        caption: ["13px", { lineHeight: "1.5", fontWeight: "400" }],
        badge: ["12px", { lineHeight: "1.4", fontWeight: "500" }],
      },
      borderRadius: {
        card: "12px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.06)",
        "card-hover": "0 4px 12px rgba(0,0,0,0.1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
