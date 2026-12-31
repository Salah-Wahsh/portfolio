import { describe, expect, it, vi } from "vitest";
import { ENDPOINT_TIMEOUT_MS, requestRemoteBrief } from "./roleFitEndpoint";

const URL_UNDER_TEST = "https://proxy.example.test/";
const body = { preset: "fde", jobText: "" };

const respond = (payload: unknown, status = 200): typeof fetch =>
  vi.fn(async () => new Response(JSON.stringify(payload), { status, headers: { "content-type": "application/json" } })) as unknown as typeof fetch;

const valid = {
  brief: ["He shipped the app and then fixed the pipeline behind it."],
  evidenceIds: ["noon-workforce-app", "noon-build-time"],
  unmatched: ["Kubernetes"],
};

describe("requestRemoteBrief", () => {
  it("reports disabled when no endpoint is configured", async () => {
    const fetchImpl = respond(valid);
    const result = await requestRemoteBrief(body, fetchImpl, null);
    expect(result).toEqual({ ok: false, reason: "disabled" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("resolves evidence ids against the page's own fact set", async () => {
    const result = await requestRemoteBrief(body, respond(valid), URL_UNDER_TEST);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.evidence.map((item) => item.id)).toEqual(["noon-workforce-app", "noon-build-time"]);
    expect(result.value.evidence[0]?.claim).toContain("11 Android release versions");
    expect(result.value.unmatched).toEqual(["Kubernetes"]);
  });

  it("rejects an evidence id that is not in the fact set", async () => {
    const result = await requestRemoteBrief(
      body,
      respond({ ...valid, evidenceIds: ["noon-workforce-app", "invented-fact"] }),
      URL_UNDER_TEST,
    );
    expect(result).toEqual({ ok: false, reason: "malformed" });
  });

  it.each([
    ["a missing brief", { evidenceIds: ["noon-workforce-app"] }],
    ["an empty brief", { brief: [], evidenceIds: ["noon-workforce-app"] }],
    ["a non-string brief entry", { brief: [42], evidenceIds: ["noon-workforce-app"] }],
    ["a blank brief entry", { brief: ["  "], evidenceIds: ["noon-workforce-app"] }],
    ["missing evidence ids", { brief: ["text"] }],
    ["an unmatched list of the wrong type", { brief: ["text"], evidenceIds: [], unmatched: "Kubernetes" }],
    ["a bare array", []],
    ["null", null],
  ])("treats %s as malformed", async (_label, payload) => {
    const result = await requestRemoteBrief(body, respond(payload), URL_UNDER_TEST);
    expect(result).toEqual({ ok: false, reason: "malformed" });
  });

  it("treats a non-JSON response as malformed rather than throwing", async () => {
    const fetchImpl = vi.fn(async () => new Response("<html>nope</html>", { status: 200 })) as unknown as typeof fetch;
    await expect(requestRemoteBrief(body, fetchImpl, URL_UNDER_TEST)).resolves.toEqual({ ok: false, reason: "error" });
  });

  it("maps 429 to rate-limited", async () => {
    const result = await requestRemoteBrief(body, respond({ error: "Request rejected." }, 429), URL_UNDER_TEST);
    expect(result).toEqual({ ok: false, reason: "rate-limited" });
  });

  it.each([400, 403, 413, 422, 500, 502])("maps %i to error", async (status) => {
    const result = await requestRemoteBrief(body, respond({ error: "Request rejected." }, status), URL_UNDER_TEST);
    expect(result).toEqual({ ok: false, reason: "error" });
  });

  it("maps an aborted request to timeout", async () => {
    const fetchImpl = vi.fn(async (_url: unknown, init?: RequestInit) => {
      await new Promise((resolve, reject) => {
        init?.signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
        setTimeout(resolve, ENDPOINT_TIMEOUT_MS * 4);
      });
      return new Response("{}");
    }) as unknown as typeof fetch;

    vi.useFakeTimers();
    const pending = requestRemoteBrief(body, fetchImpl, URL_UNDER_TEST);
    await vi.advanceTimersByTimeAsync(ENDPOINT_TIMEOUT_MS + 1);
    const result = await pending;
    vi.useRealTimers();

    expect(result).toEqual({ ok: false, reason: "timeout" });
  });

  it("maps a network failure to error", async () => {
    const fetchImpl = vi.fn(async () => {
      throw new TypeError("Failed to fetch");
    }) as unknown as typeof fetch;
    await expect(requestRemoteBrief(body, fetchImpl, URL_UNDER_TEST)).resolves.toEqual({ ok: false, reason: "error" });
  });

  it("posts JSON without credentials or a referrer", async () => {
    const fetchImpl = respond(valid);
    await requestRemoteBrief({ preset: null, jobText: "React role" }, fetchImpl, URL_UNDER_TEST);
    const [url, init] = (fetchImpl as unknown as ReturnType<typeof vi.fn>).mock.calls[0] as [string, RequestInit];
    expect(url).toBe(URL_UNDER_TEST);
    expect(init.method).toBe("POST");
    expect(init.credentials).toBe("omit");
    expect(init.referrerPolicy).toBe("no-referrer");
    expect(JSON.parse(String(init.body))).toEqual({ preset: null, jobText: "React role" });
  });
});
