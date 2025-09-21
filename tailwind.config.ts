import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        content: "1000px", // 👈 カスタム最大幅
      },
    },
  },
  plugins: [],
};

export default config;