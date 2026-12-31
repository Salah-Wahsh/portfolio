# Role-fit proxy Worker

A Cloudflare Worker that writes the role-fit brief shown by the portfolio's "Role-fit and mission
brief" drawer. It uses the **Workers AI binding**, so there is no model API key in this repository or
in the Worker's configuration.

The site does not need this Worker. With no endpoint configured the drawer runs fully offline and
is the default experience. The Worker is an optional upgrade.

## What it enforces

| Control | Where |
| --- | --- |
| POST only, `OPTIONS` answers the preflight and nothing else | `src/index.ts` |
| Exact-origin CORS allowlist from `ALLOWED_ORIGINS` (not a wildcard, not a suffix match) | `src/index.ts` |
| Per-IP rate limit through the rate-limiting binding, before the body is read | `src/index.ts` |
| `Content-Length` cap, then a counting read that aborts past the same cap | `readCappedBody` |
| Job text capped at 8000 characters after parsing | `src/prompt.ts` |
| Preset allowlist derived from the site's own preset list | `src/prompt.ts` |
| Job text sanitised and wrapped in a delimiter, declared untrusted in the system prompt | `src/prompt.ts` |
| Facts compiled in from `src/facts.ts`, unreachable by the client | `src/prompt.ts` |
| Bounded output tokens, low temperature | `src/index.ts` |
| Schema validation where every cited evidence id must exist in the compiled facts | `validateBrief` |
| Generic error bodies, no logging of pasted text | `src/index.ts` |

CORS is a browser control, not authentication. Every control above holds for a client that is not a
browser, which is the point of listing them separately.

## Deploy

Nothing here has been deployed. These are the exact steps.

```sh
# from the repository root
npm install --no-save wrangler

# 1. Authenticate. Opens a browser; no API token needed.
npx wrangler login

# 2. Set the allowlist if your site is not on https://salah-wahsh.github.io
#    Edit "ALLOWED_ORIGINS" in worker/wrangler.jsonc.

# 3. Deploy. Workers AI and the rate-limiting binding need no dashboard provisioning.
npx wrangler deploy --config worker/wrangler.jsonc
```

`wrangler deploy` prints the deployed URL, of the form
`https://salah-role-fit-proxy.<your-subdomain>.workers.dev`. The `workers.dev` subdomain is set once
per account in the Cloudflare dashboard under **Workers & Pages**.

Requirements: Wrangler 4.36.0 or later for the `ratelimits` key.

## Point the site at it

The endpoint is read at build time only.

```sh
VITE_ROLE_FIT_ENDPOINT="https://salah-role-fit-proxy.<your-subdomain>.workers.dev" npm run build
```

Vite injects the endpoint's origin into the page's `connect-src` CSP directive, so an endpoint set at
build time is the only origin the page may call. With the variable unset the drawer stays offline and
`connect-src` stays `'self'`.

For GitHub Actions, add the value as a repository variable and pass it to the build step in
`.github/workflows/deployment.yml`.

## Local run

```sh
npx wrangler dev --config worker/wrangler.jsonc
```

`wrangler dev` still calls the real Workers AI service and is billed accordingly.

## Model

`@cf/ibm-granite/granite-4.0-h-micro`, chosen for a small, cheap instruct model with a documented
`max_tokens` parameter. The response reader in `modelText` accepts both the `response` string shape
and the `choices[].message.content` chat-completion shape, so swapping the model id does not break
parsing. Check the current
[Workers AI model catalogue](https://developers.cloudflare.com/workers-ai/models/) before changing it.
