import { describe, expect, it } from "vitest";
import { MAX_JOB_CHARS, groupMatches, matchJobDescription } from "./roleFit";
import { evidence, fieldReports, rolePresets } from "../facts";

const terms = (text: string) => matchJobDescription(text).matched.map((match) => match.term);
const gaps = (text: string) => matchJobDescription(text).unmatched.map((item) => item.term);

describe("matchJobDescription", () => {
  it("matches a requirement and returns the evidence behind it", () => {
    const result = matchJobDescription("You will own our React Native app and its FastAPI backend.");
    expect(result.matched.map((match) => match.term)).toEqual(
      expect.arrayContaining(["React Native and Expo", "FastAPI"]),
    );
    const fastapi = result.matched.find((match) => match.term === "FastAPI");
    expect(fastapi?.evidence.length).toBeGreaterThan(0);
    expect(fastapi?.evidence.every((item) => item.claim.length > 0)).toBe(true);
  });

  it("reports what the description asks for that the record does not support", () => {
    const result = matchJobDescription("Strong Terraform experience, plus an OSCP.");
    expect(result.matched).toHaveLength(0);
    expect(result.unmatched.map((item) => item.term)).toEqual([
      "Infrastructure as code",
      "Offensive security certification",
    ]);
  });

  it("claims no customer-site deployment work and reports it as a gap", () => {
    const result = matchJobDescription("Forward deployed engineer, comfortable working from a customer site.");
    expect(result.matched).toHaveLength(0);
    expect(result.unmatched.map((item) => item.term)).toEqual(["On-site or customer-site deployment engagements"]);
  });

  it("does not call a forward deployed role a gap unless it asks for on-site work", () => {
    const result = matchJobDescription("Forward Deployed Engineer working in Python and FastAPI.");
    expect(result.unmatched).toHaveLength(0);
    expect(result.matched.map((match) => match.term)).toEqual(expect.arrayContaining(["Python", "FastAPI"]));
  });

  it("never scores: it only ever returns matches and gaps", () => {
    const result = matchJobDescription("React, Terraform");
    expect(Object.keys(result).sort()).toEqual(["matched", "recognisedNothing", "truncated", "unmatched"]);
  });

  it("is deterministic across repeated calls", () => {
    const text = "Looking for Python, Google Cloud, OWASP and GraphQL.";
    expect(JSON.stringify(matchJobDescription(text))).toEqual(JSON.stringify(matchJobDescription(text)));
  });

  it("respects token boundaries instead of matching inside words", () => {
    expect(terms("We use Preact and a gorust helper")).not.toContain("React");
    expect(gaps("We use Preact and a gorust helper")).not.toContain("Go");
    expect(terms("We use React")).toContain("React");
  });

  it("matches punctuation-bearing terms", () => {
    expect(terms("Deep C++ background required")).toContain("C++");
    expect(gaps("Built on C# and .NET 8")).toContain("C# and .NET");
  });

  it("is case insensitive", () => {
    expect(terms("TYPESCRIPT, typescript, TypeScript")).toContain("TypeScript");
  });

  it("flags and truncates input past the cap without throwing", () => {
    const padded = `${"filler ".repeat(2000)}terraform`;
    expect(padded.length).toBeGreaterThan(MAX_JOB_CHARS);
    const result = matchJobDescription(padded);
    expect(result.truncated).toBe(true);
    expect(result.unmatched.map((item) => item.term)).not.toContain("Infrastructure as code");
    expect(matchJobDescription("terraform").unmatched.map((item) => item.term)).toContain("Infrastructure as code");
  });

  it("distinguishes an unrecognised description from a poor fit", () => {
    expect(matchJobDescription("We bake sourdough on a wood fire.").recognisedNothing).toBe(true);
    expect(matchJobDescription("React role").recognisedNothing).toBe(false);
  });

  it("returns no match and no gap for empty input", () => {
    const result = matchJobDescription("");
    expect(result.matched).toHaveLength(0);
    expect(result.unmatched).toHaveLength(0);
    expect(result.recognisedNothing).toBe(true);
  });

  it("groups matches while preserving declaration order within a group", () => {
    const grouped = groupMatches(matchJobDescription("TypeScript, Python, React, Next.js").matched);
    expect(grouped.map(([group]) => group)).toEqual(["Languages", "Frontend"]);
    expect(grouped[0]?.[1].map((match) => match.term)).toEqual(["TypeScript", "Python"]);
  });
});

describe("profile facts integrity", () => {
  it("gives every evidence entry a unique id", () => {
    const ids = evidence.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("resolves every evidence id a preset cites", () => {
    const ids = new Set(evidence.map((item) => item.id));
    for (const preset of rolePresets) {
      for (const id of preset.evidenceIds) expect(ids.has(id), `${preset.id} cites ${id}`).toBe(true);
    }
  });

  it("gives every preset a hand-written brief and cites the work behind it", () => {
    for (const preset of rolePresets) {
      expect(preset.brief.length).toBeGreaterThanOrEqual(2);
      expect(preset.brief.every((paragraph) => paragraph.trim().length > 0)).toBe(true);
      expect(preset.evidenceIds.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("names a source for every field report row and omits an empty before", () => {
    const ids = new Set(evidence.map((item) => item.id));
    for (const report of fieldReports) {
      for (const transition of report.transitions) {
        expect(ids.has(transition.evidenceId), `${report.id}/${transition.label}`).toBe(true);
        expect(transition.before === undefined || transition.before.trim().length > 0).toBe(true);
        if (transition.metric) expect(transition.before, `${transition.label} charts without a before`).toBeTruthy();
      }
    }
  });

  it("resolves every evidence id a supported matcher term cites", () => {
    const all = matchJobDescription(
      [
        "typescript javascript python rust swift php c++ sql react next.js tailwind accessibility",
        "react native android arabic fastapi nestjs node.js postgres rest event-driven",
        "data pipeline bigquery performance google cloud aws docker ci/cd linux tls self-hosted",
        "oauth rbac owasp penetration testing gitleaks soc active directory jest llm machine learning",
        "mentor agile algorithm bachelor blockchain",
      ].join(" "),
    );
    expect(all.matched.length).toBeGreaterThan(30);
    for (const match of all.matched) {
      expect(match.evidence.length, `${match.term} has no evidence`).toBeGreaterThan(0);
    }
  });
});
