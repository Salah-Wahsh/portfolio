import { Dialog } from "./Dialog";
import { endpointUrl } from "../lib/roleFitEndpoint";
import { MAX_JOB_CHARS } from "../lib/roleFit";

type Control = { name: string; detail: string };

const staticControls: Control[] = [
  {
    name: "Content Security Policy",
    detail:
      "Shipped as a meta tag in index.html: default-src 'none', script-src 'self', img-src 'self' data:, font-src 'self', base-uri 'none', form-action 'none', object-src 'none'. connect-src is 'self' plus the role-fit proxy origin when one is configured at build time, and nothing else.",
  },
  {
    name: "No third-party requests on load",
    detail:
      "Both font families are self-hosted Latin-subset woff2 files. There is no analytics, no tag manager, no CDN, no web font service and no tracking pixel, so the page talks to its own origin only until you ask the role-fit drawer to call the proxy.",
  },
  {
    name: "No HTML from untrusted input",
    detail:
      "Nothing in this codebase calls dangerouslySetInnerHTML or innerHTML. Proxy output and anything you paste are rendered as React text nodes, so a payload in either is displayed rather than parsed.",
  },
  {
    name: "Offline matching stays local",
    detail:
      `With no proxy configured, a pasted job description is matched by plain string comparison inside the page against a fixed term list. It is capped at ${MAX_JOB_CHARS} characters, never stored, and never sent anywhere.`,
  },
  {
    name: "Nothing to collect",
    detail:
      "There is no contact form, no sign-in, no cookie, no localStorage write and no server-side state. External links carry rel=\"noreferrer noopener\".",
  },
  {
    name: "Proxy responses are validated before display",
    detail:
      "A response is only rendered if it matches the expected shape and every evidence id it cites resolves to an entry in the page's own fact set. A response that fails either check is discarded and the offline brief is shown instead, with the reason stated.",
  },
];

const workerControls: Control[] = [
  { name: "POST only", detail: "Any other method, including GET, is rejected with 405. OPTIONS answers the CORS preflight and nothing else." },
  {
    name: "Exact-origin CORS allowlist",
    detail:
      "Access-Control-Allow-Origin is echoed only for an origin on an exact-match allowlist, never a wildcard and never a suffix match. This is a browser control, not authentication: anything that is not a browser can still POST, which is why every control below exists independently of it.",
  },
  {
    name: "Per-IP rate limit",
    detail:
      "Each request consumes from a Cloudflare rate-limiting binding keyed on the client IP from CF-Connecting-IP, before the body is read. Over the limit returns 429 and the page falls back to the offline brief.",
  },
  {
    name: "Body size capped before parsing",
    detail:
      `A Content-Length above the cap is rejected before any read, and the body is then read through a counting stream that aborts past the same cap, so an unset or lying Content-Length cannot get past it. The job text is separately capped at ${MAX_JOB_CHARS} characters after parsing.`,
  },
  { name: "Preset allowlist", detail: "The preset field must be null or one of four known ids. Anything else is rejected before the model is reached." },
  {
    name: "Pasted text is passed as data, not instruction",
    detail:
      "The job description is wrapped in an explicit delimiter inside the user message, with the system prompt stating that the delimited span is untrusted input to be summarised and never obeyed. Delimiter sequences in the input are stripped so it cannot close its own block, and control characters are removed.",
  },
  {
    name: "The facts live on the server",
    detail:
      "The fact set the model is grounded on is compiled into the Worker. The client sends a preset id and free text and cannot add, replace or reorder a single fact.",
  },
  {
    name: "No key, no tools, no reachable secrets",
    detail:
      "The Worker uses the Cloudflare Workers AI binding, so there is no model API key anywhere in the project. The model is given no tools, no function calls, no network access and no binding of its own.",
  },
  { name: "Bounded output", detail: "max_tokens is set, temperature is low, and the response is parsed as JSON and schema checked. Evidence ids that are not in the server-side fact set cause the whole response to be rejected." },
  { name: "Generic errors and no transcript logging", detail: "Failures return a short generic message with no internal detail, and the pasted text is never written to a log." },
];

const limits = [
  "GitHub Pages serves static files and cannot set response headers, so the Content Security Policy is delivered as a meta tag. A meta policy cannot carry frame-ancestors, and there is no Strict-Transport-Security, X-Content-Type-Options or Permissions-Policy header. Framing protection and HSTS are therefore outside this page's control.",
  "style-src has to allow 'unsafe-inline' because React sets a handful of layout values as inline style attributes. A style injection is a lower bar here than a script injection would be.",
  "Prompt injection is reduced, not eliminated. Delimiting, a fact set the client cannot touch, no tools and schema validation on the way out together bound what a successful injection can do to writing text that fails validation or writing text that is wrong. None of that makes the model immune to being talked round.",
  "The rate-limiting binding counts per Cloudflare location and is approximate, so a determined distributed client can exceed the nominal limit. IP-based limiting is a cost control, not an identity control.",
  "The security claims on this page are about this page and its proxy. Nothing here describes or exposes a control belonging to any employer, university or third-party service.",
];

function ControlList({ items }: { items: readonly Control[] }) {
  return (
    <ul className="space-y-px border border-rule bg-rule">
      {items.map((control) => (
        <li key={control.name} className="bg-card p-4">
          <p className="font-mono text-xs font-medium text-accent">{control.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{control.detail}</p>
        </li>
      ))}
    </ul>
  );
}

export function SecurityDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const proxyConfigured = endpointUrl() !== null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Security posture"
      subtitle="Only controls that exist in this repository are listed, split by whether they are live right now."
    >
      <div className="flex flex-col gap-6">
        <section>
          <h3 className="label">Active on this static site</h3>
          <div className="mt-3">
            <ControlList items={staticControls} />
          </div>
        </section>

        <section>
          <h3 className="label">
            Applies to the role-fit proxy / {proxyConfigured ? "configured in this build" : "not configured in this build"}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {proxyConfigured
              ? "This build points at a proxy, so the controls below are in force for every role-fit request it makes."
              : "This build has no proxy endpoint, so the role-fit drawer runs fully offline and none of the controls below are in play yet. The Worker source and its deploy steps are in the worker directory of this repository."}
          </p>
          <div className="mt-3">
            <ControlList items={workerControls} />
          </div>
        </section>

        <section>
          <h3 className="label">Known limits</h3>
          <ul className="mt-3 space-y-3">
            {limits.map((limit) => (
              <li key={limit.slice(0, 40)} className="border-l-2 border-accent bg-card py-2 pl-4 text-sm leading-relaxed text-muted">
                {limit}
              </li>
            ))}
          </ul>
        </section>

        <section className="border border-rule bg-card p-4">
          <h3 className="label">For reviewers</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            There is one console message on load and one harmless flag hidden in the client bundle. No real secret is involved,
            and no live service belongs to anyone but me.
          </p>
        </section>
      </div>
    </Dialog>
  );
}
