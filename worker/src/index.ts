import {
  MAX_BODY_BYTES,
  MAX_JOB_CHARS,
  MAX_OUTPUT_TOKENS,
  MODEL,
  evidenceIds,
  presetIds,
  sanitiseJobText,
  systemPrompt,
  userPrompt,
} from "./prompt";

export type Env = {
  AI: { run: (model: string, input: unknown) => Promise<unknown> };
  ROLE_FIT_LIMITER: { limit: (options: { key: string }) => Promise<{ success: boolean }> };
  ALLOWED_ORIGINS: string;
};

const json = (body: unknown, status: number, headers: Record<string, string>): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });

const fail = (status: number, headers: Record<string, string>): Response =>
  json({ error: "Request rejected." }, status, headers);

const allowedOrigin = (env: Env, origin: string | null): string | null => {
  if (!origin) return null;
  const allowlist = env.ALLOWED_ORIGINS.split(",")
    .map((value) => value.trim())
    .filter((value) => value.length > 0);
  return allowlist.includes(origin) ? origin : null;
};

const corsHeaders = (origin: string): Record<string, string> => ({
  "access-control-allow-origin": origin,
  "access-control-allow-methods": "POST, OPTIONS",
  "access-control-allow-headers": "content-type",
  "access-control-max-age": "86400",
  vary: "origin",
});

const readCappedBody = async (request: Request, cap: number): Promise<string | null> => {
  const declared = request.headers.get("content-length");
  if (declared !== null && Number(declared) > cap) return null;

  const body = request.body;
  if (!body) return "";

  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    total += value.byteLength;
    if (total > cap) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder("utf-8", { fatal: false }).decode(merged);
};

type Payload = { preset: string | null; jobText: string };

const readPayload = (raw: string): Payload | null => {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return null;

  const { preset, jobText } = parsed as Record<string, unknown>;
  if (preset !== null && preset !== undefined && typeof preset !== "string") return null;
  if (typeof preset === "string" && !presetIds.includes(preset)) return null;
  if (jobText !== undefined && typeof jobText !== "string") return null;
  if (typeof jobText === "string" && jobText.length > MAX_JOB_CHARS) return null;

  const cleaned = sanitiseJobText(typeof jobText === "string" ? jobText : "");
  const chosen = typeof preset === "string" ? preset : null;
  if (!chosen && cleaned.length === 0) return null;

  return { preset: chosen, jobText: cleaned };
};

const modelText = (response: unknown): string | null => {
  if (typeof response === "string") return response;
  if (typeof response !== "object" || response === null) return null;

  const direct = (response as { response?: unknown }).response;
  if (typeof direct === "string") return direct;

  const choices = (response as { choices?: unknown }).choices;
  if (Array.isArray(choices)) {
    const content = (choices[0] as { message?: { content?: unknown } } | undefined)?.message?.content;
    if (typeof content === "string") return content;
  }
  return null;
};

const extractJson = (text: string): unknown => {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end <= start) throw new Error("no object");
  return JSON.parse(text.slice(start, end + 1));
};

const isBoundedStrings = (value: unknown, max: number, maxLength: number): value is string[] =>
  Array.isArray(value) &&
  value.length <= max &&
  value.every((item) => typeof item === "string" && item.trim().length > 0 && item.length <= maxLength);

type Brief = { brief: string[]; evidenceIds: string[]; unmatched: string[] };

const validateBrief = (candidate: unknown): Brief | null => {
  if (typeof candidate !== "object" || candidate === null) return null;
  const record = candidate as Record<string, unknown>;

  const brief = record["brief"];
  const ids = record["evidenceIds"];
  const unmatched = record["unmatched"] ?? [];

  if (!isBoundedStrings(brief, 4, 1200) || brief.length === 0) return null;
  if (!isBoundedStrings(ids, 10, 80) || ids.length === 0) return null;
  if (!isBoundedStrings(unmatched, 6, 160)) return null;
  if (!ids.every((id) => evidenceIds.has(id))) return null;

  return { brief, evidenceIds: ids, unmatched };
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = allowedOrigin(env, request.headers.get("origin"));

    if (request.method === "OPTIONS") {
      return origin ? new Response(null, { status: 204, headers: corsHeaders(origin) }) : new Response(null, { status: 403 });
    }
    if (request.method !== "POST") {
      return fail(405, { allow: "POST, OPTIONS", ...(origin ? corsHeaders(origin) : {}) });
    }
    if (!origin) return fail(403, {});

    const cors = corsHeaders(origin);

    const { success } = await env.ROLE_FIT_LIMITER.limit({ key: request.headers.get("cf-connecting-ip") ?? "unknown" });
    if (!success) return fail(429, { ...cors, "retry-after": "60" });

    const raw = await readCappedBody(request, MAX_BODY_BYTES);
    if (raw === null) return fail(413, cors);

    const payload = readPayload(raw);
    if (!payload) return fail(400, cors);

    let brief: Brief | null;
    try {
      const response = await env.AI.run(MODEL, {
        messages: [
          { role: "system", content: systemPrompt() },
          { role: "user", content: userPrompt(payload.preset, payload.jobText) },
        ],
        max_tokens: MAX_OUTPUT_TOKENS,
        temperature: 0.2,
      });
      const text = modelText(response);
      brief = text === null ? null : validateBrief(extractJson(text));
    } catch {
      return fail(502, cors);
    }

    if (!brief) return fail(422, cors);
    return json(brief, 200, cors);
  },
};
