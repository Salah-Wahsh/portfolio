import { defineConfig, type Plugin } from "vitest/config";
import react from "@vitejs/plugin-react";

const endpointOrigin = (raw: string | undefined): string => {
  if (!raw) return "";
  try {
    return ` ${new URL(raw).origin}`;
  } catch {
    throw new Error(`VITE_ROLE_FIT_ENDPOINT is not a valid absolute URL: ${raw}`);
  }
};

const csp = (connectExtra: string): Plugin => ({
  name: "csp-meta",
  transformIndexHtml: (html) =>
    html.replace(
      "<!--CSP-->",
      `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'${connectExtra}; base-uri 'none'; form-action 'none'; object-src 'none'">`,
    ),
});

export default defineConfig(({ mode }) => ({
  plugins: [react(), csp(endpointOrigin(process.env["VITE_ROLE_FIT_ENDPOINT"]))],
  base: "/portfolio/",
  build: { target: "es2022", sourcemap: mode !== "production" },
  test: {
    globals: true,
    environment: "node",
    include: ["src/**/*.test.ts", "tests/**/*.test.ts", "worker/**/*.test.ts"],
  },
}));
