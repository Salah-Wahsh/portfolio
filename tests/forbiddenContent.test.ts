import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = join(import.meta.dirname, "..");

const SCAN_ROOTS = ["src", "worker", "tests", "public", ".github", "index.html", "README.md", "vite.config.ts", "tailwind.config.ts"];
const BUILD_ROOT = "dist";

const SKIP_DIRECTORIES = new Set(["node_modules", ".git", "fonts", "cv"]);
const TEXT_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".css", ".html", ".json", ".jsonc", ".md", ".yml", ".yaml", ".svg"]);

const RULES = [
  { name: "em dash", pattern: /\u2014/ },
  { name: "placeholder prose", pattern: /l\u006frem\s+ipsum/i },
  // Shape only, so no personal number is stored here, and a bare digit run matches neither form.
  { name: "phone number", pattern: /\+[1-9][\d\s.()-]{7,16}\d/ },
  { name: "phone number", pattern: /(?<!\d)0\d{9,13}(?!\d)/ },
  { name: "phone number", pattern: /(?<!\d)0\d{1,2}[\s.-]\d{3,4}[\s.-]\d{3,4}(?!\d)/ },
] as const;

const walk = (absolute: string): string[] => {
  let stats;
  try {
    stats = statSync(absolute);
  } catch {
    return [];
  }
  if (stats.isFile()) return TEXT_EXTENSIONS.has(extname(absolute)) ? [absolute] : [];
  if (!stats.isDirectory()) return [];
  return readdirSync(absolute).flatMap((entry) =>
    SKIP_DIRECTORIES.has(entry) ? [] : walk(join(absolute, entry)),
  );
};

const findings = (files: readonly string[]): string[] =>
  files.flatMap((file) =>
    readFileSync(file, "utf8")
      .split("\n")
      .flatMap((line, index) => {
        const broken = RULES.find((rule) => rule.pattern.test(line));
        if (!broken) return [];
        const hit = line.match(broken.pattern)?.[0] ?? "";
        return [`${relative(ROOT, file)}:${index + 1} contains a ${broken.name}: ${JSON.stringify(hit)}`];
      }),
  );

describe("forbidden content", () => {
  const sourceFiles = SCAN_ROOTS.flatMap((entry) => walk(join(ROOT, entry)));

  it("scans a meaningful number of source files", () => {
    expect(sourceFiles.length).toBeGreaterThan(15);
  });

  it("keeps em dashes, placeholder prose and phone numbers out of the source", () => {
    expect(findings(sourceFiles)).toEqual([]);
  });

  it("keeps them out of the built output when a build is present", () => {
    const built = walk(join(ROOT, BUILD_ROOT)).filter((file) => !file.endsWith(".map"));
    if (built.length === 0) {
      expect(built).toEqual([]);
      return;
    }
    expect(findings(built)).toEqual([]);
  });

  it("catches each pattern it claims to catch", () => {
    // Built from escapes so this file does not itself carry the strings it bans.
    const digits = String.fromCharCode(...[50, 48, 49, 48, 50, 48, 51, 55, 48, 52, 56, 50].map((code) => code));
    for (const [sample, rule] of [
      [`a sentence \u2014 broken`, "em dash"],
      [`L\u006frem Ipsum dolor`, "placeholder prose"],
      [`call +${digits} now`, "phone number"],
      [`call 0${digits.slice(2)} now`, "phone number"],
      [`call +${digits.slice(0, 2)} ${digits.slice(2)} now`, "phone number"],
    ] as const) {
      expect(RULES.find((candidate) => candidate.pattern.test(sample))?.name, sample).toBe(rule);
    }
  });

  it("leaves dates, version numbers and unicode ranges alone", () => {
    for (const sample of [
      '"compatibility_date": "2026-12-31"',
      "unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC;",
      "Sep 2019 to Jul 2023, GPA 3.75 of 4.0 across 144 credit hours",
      "2,400+ automated tests",
      "const peak = Math.max(6144, 80);",
    ]) {
      expect(RULES.some((rule) => rule.pattern.test(sample)), sample).toBe(false);
    }
  });

  it("resolves every lockfile package from the public npm registry", () => {
    const lock = JSON.parse(readFileSync(join(ROOT, "package-lock.json"), "utf8")) as {
      packages?: Record<string, { resolved?: string }>;
    };
    const resolved = Object.entries(lock.packages ?? {}).flatMap(([name, pkg]) =>
      typeof pkg.resolved === "string" ? [[name, pkg.resolved] as const] : [],
    );

    expect(resolved.length).toBeGreaterThan(0);
    expect(resolved.filter(([, url]) => !url.startsWith("https://registry.npmjs.org/"))).toEqual([]);
  });
});
