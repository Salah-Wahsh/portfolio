import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Resolved per sheet tone by the .sheet-blue / .sheet-white classes in index.css.
        fg: "var(--fg)",
        dim: "var(--dim)",
        edge: "var(--edge)",
        sheet: "var(--sheet)",
        ground: "#072034",
        blueprint: "#0d355c",
        accent: "#f5a524",
      },
      fontFamily: {
        display: ['"Schibsted Grotesk"', '"Inter"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: { sheet: "74rem" },
    },
  },
  plugins: [],
} satisfies Config;
