import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0F172A", // Primary headings
          dark: "#0F172A",
          footer: "#1E293B", // Gradient end for footer
        },
        gray: {
          soft: "#64748B", // Body text
        },
        cloud: "#F8FAFC", // Background (sesuai gambar)
        saas: {
          blue: "#2563EB",
          light: "#3882F6",
          accent: "#93C5FD",
        },
      },
      backgroundImage: {
        "gradient-cta": "linear-gradient(to right, #2563EB, #3882F6)",
        "gradient-footer": "linear-gradient(to bottom, #0F172A, #1E293B)",
      },
    },
  },
  plugins: [],
};
export default config;