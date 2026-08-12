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
        vanta: {
          bg: "#03070B",
          card: "#071016",
          "card-hover": "#0C1924",
          border: "rgba(245, 247, 247, 0.08)",
          "border-active": "rgba(24, 240, 110, 0.3)",
          green: "#18F06E",
          "green-dark": "#00C96B",
          cyan: "#29E6D0",
          text: "#F5F7F7",
          muted: "#8C989D",
          dim: "rgba(140, 152, 157, 0.4)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite alternate",
        "scanline": "scanline 8s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "ping-slow": "ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
      keyframes: {
        glowPulse: {
          "0%": { boxShadow: "0 0 15px rgba(24, 240, 110, 0.15)" },
          "100%": { boxShadow: "0 0 35px rgba(24, 240, 110, 0.35)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(1000%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-cyber": "linear-gradient(135deg, #18F06E 0%, #29E6D0 100%)",
        "vanta-glow": "radial-gradient(circle at 50% 50%, rgba(24, 240, 110, 0.08) 0%, rgba(3, 7, 11, 0) 70%)",
      },
    },
  },
  plugins: [],
};
export default config;
