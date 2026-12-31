import { evidenceFor } from "./roleFit";
import type { Evidence } from "../facts";

export const ENDPOINT_TIMEOUT_MS = 8000;

export type RemoteBrief = {
  brief: string[];
  evidence: Evidence[];
  unmatched: string[];
};

export type RemoteOutcome =
  | { ok: true; value: RemoteBrief }
  | { ok: false; reason: "disabled" | "rate-limited" | "timeout" | "error" | "malformed" };

const isStringArray = (value: unknown, max: number): value is string[] =>
  Array.isArray(value) &&
  value.length <= max &&
  value.every((item) => typeof item === "string" && item.trim().length > 0 && item.length <= 1200);

const parse = (payload: unknown): RemoteBrief | null => {
  if (typeof payload !== "object" || payload === null) return null;
  const { brief, evidenceIds, unmatched } = payload as Record<string, unknown>;
  if (!isStringArray(brief, 6) || brief.length === 0) return null;
  if (!isStringArray(evidenceIds, 12)) return null;
  if (unmatched !== undefined && !isStringArray(unmatched, 12)) return null;

  const resolved = evidenceFor(evidenceIds);
  if (resolved.length !== evidenceIds.length) return null;

  return { brief, evidence: resolved, unmatched: unmatched ?? [] };
};

export const endpointUrl = (): string | null => {
  const raw = import.meta.env["VITE_ROLE_FIT_ENDPOINT"];
  return typeof raw === "string" && raw.length > 0 ? raw : null;
};

export async function requestRemoteBrief(
  body: { preset: string | null; jobText: string },
  fetchImpl: typeof fetch = fetch,
  url: string | null = endpointUrl(),
): Promise<RemoteOutcome> {
  if (!url) return { ok: false, reason: "disabled" };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ENDPOINT_TIMEOUT_MS);

  try {
    const response = await fetchImpl(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
      mode: "cors",
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });

    if (response.status === 429) return { ok: false, reason: "rate-limited" };
    if (!response.ok) return { ok: false, reason: "error" };

    const parsed = parse(await response.json());
    return parsed ? { ok: true, value: parsed } : { ok: false, reason: "malformed" };
  } catch (error) {
    return { ok: false, reason: error instanceof DOMException && error.name === "AbortError" ? "timeout" : "error" };
  } finally {
    clearTimeout(timer);
  }
}
