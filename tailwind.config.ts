import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}", // Inga 'src/' irukka koodathu!
  ],
  theme: {
    extend: {
      colors: {
        snickersRed: '#c8102e',
        snickersBlue: '#004b96',
        snickersBg: '#f4f4f4',
      },
    },
  },
  plugins: [],
};
export default config;