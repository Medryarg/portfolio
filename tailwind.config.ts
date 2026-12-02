import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B1220",
        midnight: "#17263D",
        electric: "#4F8CFF",
        soft: "#F4F6FA",
        muted: "#929BAC"
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"]
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        spinSlow: { to: { transform: "rotate(360deg)" } }
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "spin-slow": "spinSlow 40s linear infinite"
      }
    }
  },
  plugins: []
};
export default config;
