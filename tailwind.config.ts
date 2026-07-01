import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        washi: "#F8F6F2",
        ink: "#1A1A1A",
        forest: {
          DEFAULT: "#23412E",
          light: "#2F5540",
          dark: "#152A1D",
        },
        gold: {
          DEFAULT: "#C6A96A",
          light: "#DCC694",
          dark: "#A8894F",
        },
        mist: "#EFEBE3",
        stone: "#8A8377",
      },
      fontFamily: {
        mincho: ["'Shippori Mincho'", "serif"],
        garamond: ["'Cormorant Garamond'", "serif"],
        sans: ["'Zen Kaku Gothic New'", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
        widest3: "0.5em",
      },
      backgroundImage: {
        "steam-gradient":
          "radial-gradient(60% 60% at 50% 40%, rgba(198,169,106,0.18) 0%, rgba(198,169,106,0) 70%)",
        "forest-gradient":
          "linear-gradient(180deg, rgba(21,42,29,0.0) 0%, rgba(21,42,29,0.85) 100%)",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(26,26,26,0.25)",
        gold: "0 10px 40px -10px rgba(198,169,106,0.45)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        steam: {
          "0%": { transform: "translateY(0) scaleX(1)", opacity: "0" },
          "15%": { opacity: "0.5" },
          "50%": { transform: "translateY(-40px) scaleX(1.4)", opacity: "0.3" },
          "100%": { transform: "translateY(-90px) scaleX(1.8)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        rise: "rise 1s cubic-bezier(0.16,1,0.3,1) forwards",
        steam: "steam 4s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
