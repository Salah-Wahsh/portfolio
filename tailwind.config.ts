import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f6f7f8",
        card: "#ffffff",
        ink: "#15181d",
        muted: "#5a6069",
        faint: "#666c76",
        rule: "#dde0e4",
        accent: "#0f4fd8",
        "accent-soft": "#eaf0fd",
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: { dossier: "68rem" },
    },
  },
  plugins: [],
} satisfies Config;
