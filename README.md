# salah-wahsh.github.io/portfolio

A set of engineering drawings rather than a portfolio template: the work, the teaching, the
open-source tools and the home lab, each on its own sheet, plus an offline role-fit brief and a
written-up security posture for the page itself.

Live at <https://salah-wahsh.github.io/portfolio/>.

## Stack

React 18, TypeScript in strict mode, Vite 6, Tailwind CSS 3, Vitest, and GSAP with ScrollTrigger for
the drawing animations. No UI library, no 3D. Three self-hosted Latin-subset `woff2` fonts, so the
page makes no third-party request on load.

```sh
npm install
npm run dev        # local dev server
npm run build      # type check, then build to dist/
npm run preview    # serve dist/ at /portfolio/
npm run lint
npm test
```

## How the content is sourced

Everything the page states lives in `src/facts.ts`, which is the single source of truth for the page,
the role-fit matcher, the timeline and the facts the Worker grounds its model on. Each claim is an
`evidence` entry with an id, and components cite ids rather than repeating prose, so nothing can drift
between sections. A row carries a chart only where a real before figure exists; where no before is
recorded at all, the row shows the delivered work with no before column.

The lab titles, licences and tool behaviour come from the author's own public repositories, read at
their default branch: `EH-AAST` at `207f801`, `mac-hdmi-fix` at `703e9e8` and
`joyroom-usb-volume-macos` at `f4609b9`.

`tests/forbiddenContent.test.ts` fails the build if an em dash, placeholder prose or a phone-shaped
number reaches the source or the built output.

## Role-fit and mission brief

The drawer has two modes, and offline is the default.

**Offline** is the whole feature on its own. Each preset returns a hand-written brief with the work
behind it. A pasted job description is matched by deterministic string comparison against the term
list in `src/lib/roleFit.ts`, in the browser, and nothing is sent anywhere. Only a pasted description
gets the unmatched list, naming what it asks for that the record does not support. There is no score.

**Assisted** needs `VITE_ROLE_FIT_ENDPOINT` set at build time, pointing at the Cloudflare Worker in
[`worker/`](worker/README.md). The response is schema checked and every evidence id it cites must
resolve against `src/facts.ts`; a timeout, an error, a 429 or output that fails validation falls back
to the offline brief and says why. The Worker has not been deployed; `worker/README.md` has the exact
steps.

When an endpoint is set, Vite injects its origin into the page's `connect-src` directive, so the
configured proxy is the only origin the page may call.

## Accessibility and performance

One native `<dialog>` primitive backs the command palette and both drawers, so focus trapping, focus
return and Escape come from the platform. `Cmd+K` and `Ctrl+K` open the palette, and a visible button
does the same for touch. The home lab topology is DOM text, operable by keyboard, with a written text
equivalent. The two open-source illustrations are a toggle button and a native range input, so they
work by keyboard and by touch and never play audio. The layout holds at 360px with no horizontal
scrolling, and every drawing has a phone composition rather than a shrunken desktop one.

Every drawing is rendered in its finished state and GSAP only replays it, so the page is complete
before any animation runs. `src/lib/motion.ts` imports GSAP dynamically after first render, skips the
import entirely under `prefers-reduced-motion`, reacts to that setting changing, and reverts every
timeline and ScrollTrigger through `gsap.context` on unmount and on field-report tab changes. If the
chunk fails to load, the page keeps its finished state.

GitHub Pages cannot set response headers, so the Content Security Policy ships as a meta tag. The
"Inspect security posture" drawer lists every control that actually exists in this repository, split
by whether it is live on the static site or only applies once the Worker is deployed, and names the
limits of each.

## Deploy

A push to `main` runs `.github/workflows/deployment.yml`, which lints, type checks, tests, builds,
re-checks the built output and publishes `dist/` to the `gh-pages` branch that Pages serves. `dist/`
is not committed.
