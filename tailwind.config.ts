import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "sans-serif"]
      },
      backgroundImage: {
        "gradient-sky":
          "linear-gradient(135deg, #0f172a 0%, #1d4ed8 40%, #22d3ee 100%)"
      }
    }
  },
  plugins: []
};

export default config;

