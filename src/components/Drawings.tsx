import type { Metric } from "../facts";
import { drawOnEnter, fillOnEnter, useDrawing } from "../lib/motion";

const SYSTEM_LABEL =
  "Drawing: a React Native mobile app in English and Arabic, and Next.js operations and admin portals, both drawn onto a FastAPI backend. A dimension line measures the 11 Android release versions prepared between August and December 2026.";

const svgProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  role: "img",
} as const;

function WideSystem() {
  return (
    <svg {...svgProps} viewBox="0 0 560 540" className="hidden w-full sm:block" aria-label={SYSTEM_LABEL}>
      <g className="ink-client">
        <rect x="16" y="24" width="104" height="176" pathLength={1} className="ink" />
        <line x1="48" y1="42" x2="88" y2="42" pathLength={1} className="ink" />
        <rect x="16" y="280" width="214" height="104" pathLength={1} className="ink" />
        <line x1="16" y1="300" x2="230" y2="300" pathLength={1} className="ink" />
      </g>

      <polyline points="120,112 248,112 248,190 336,190" pathLength={1} className="ink ink-link" />
      <polyline points="230,332 248,332 248,230 336,230" pathLength={1} className="ink ink-link" />

      <rect x="336" y="150" width="208" height="120" pathLength={1} className="ink ink-server" />

      <g className="ink-dim">
        <line x1="16" y1="500" x2="16" y2="520" pathLength={1} className="ink" />
        <line x1="544" y1="500" x2="544" y2="520" pathLength={1} className="ink" />
        <line x1="16" y1="510" x2="544" y2="510" pathLength={1} className="ink ink-extend" />
      </g>

      <g fill="currentColor" stroke="none" className="ink-text">
        <text x="16" y="228" fontSize="19" fontWeight="600" className="font-display">
          Mobile app, EN and AR
        </text>
        <text x="16" y="250" fontSize="14" opacity="0.8" className="font-mono">
          React Native, Expo
        </text>
        <text x="16" y="412" fontSize="19" fontWeight="600" className="font-display">
          Operations and admin portals
        </text>
        <text x="16" y="434" fontSize="14" opacity="0.8" className="font-mono">
          Next.js App Router
        </text>
        <text x="440" y="202" fontSize="19" fontWeight="600" textAnchor="middle" className="font-display">
          FastAPI backend
        </text>
        <text x="440" y="224" fontSize="14" opacity="0.8" textAnchor="middle" className="font-mono">
          Python
        </text>
        <text x="280" y="488" fontSize="14" opacity="0.8" textAnchor="middle" className="font-mono">
          11 Android release versions, Aug to Dec 2026
        </text>
      </g>
    </svg>
  );
}

function TallSystem() {
  return (
    <svg {...svgProps} viewBox="0 0 320 560" className="w-full sm:hidden" aria-label={SYSTEM_LABEL}>
      <g className="ink-client">
        <rect x="16" y="20" width="80" height="136" pathLength={1} className="ink" />
        <line x1="36" y1="34" x2="76" y2="34" pathLength={1} className="ink" />
        <rect x="16" y="228" width="160" height="84" pathLength={1} className="ink" />
        <line x1="16" y1="246" x2="176" y2="246" pathLength={1} className="ink" />
      </g>

      <polyline points="96,88 296,88 296,441 280,441" pathLength={1} className="ink ink-link" />
      <polyline points="176,270 296,270" pathLength={1} className="ink ink-link" />

      <rect x="60" y="398" width="220" height="86" pathLength={1} className="ink ink-server" />

      <g className="ink-dim">
        <line x1="16" y1="522" x2="16" y2="538" pathLength={1} className="ink" />
        <line x1="304" y1="522" x2="304" y2="538" pathLength={1} className="ink" />
        <line x1="16" y1="530" x2="304" y2="530" pathLength={1} className="ink ink-extend" />
      </g>

      <g fill="currentColor" stroke="none" className="ink-text">
        <text x="16" y="182" fontSize="15" fontWeight="600" className="font-display">
          Mobile app, EN and AR
        </text>
        <text x="16" y="201" fontSize="13" opacity="0.8" className="font-mono">
          React Native, Expo
        </text>
        <text x="16" y="338" fontSize="15" fontWeight="600" className="font-display">
          Operations and admin portals
        </text>
        <text x="16" y="357" fontSize="13" opacity="0.8" className="font-mono">
          Next.js App Router
        </text>
        <text x="170" y="436" fontSize="15" fontWeight="600" textAnchor="middle" className="font-display">
          FastAPI backend
        </text>
        <text x="170" y="455" fontSize="13" opacity="0.8" textAnchor="middle" className="font-mono">
          Python
        </text>
        <text x="160" y="512" fontSize="13" opacity="0.8" textAnchor="middle" className="font-mono">
          11 Android release versions
        </text>
      </g>
    </svg>
  );
}

export function SystemDrawing() {
  // On a phone the hero drawing sits below the fold, so it waits; on a desktop it is already in view and plays at once.
  const scope = useDrawing<HTMLDivElement>(({ gsap }, element) => {
    gsap
      .timeline({ scrollTrigger: { trigger: element, start: "top 90%", once: true } })
      .from(".ink-client .ink", { strokeDashoffset: 1, duration: 0.45, ease: "power1.inOut", stagger: 0.09 })
      .from(".ink-link", { strokeDashoffset: 1, duration: 0.4, ease: "power1.inOut", stagger: 0.08 }, "-=0.1")
      .from(".ink-server", { strokeDashoffset: 1, duration: 0.4, ease: "power1.inOut" })
      .from(".ink-dim", { opacity: 0, duration: 0.2 }, "-=0.05")
      .from(".ink-extend", { scaleX: 0, transformOrigin: "left center", duration: 0.45, ease: "power2.out" }, "<")
      .from(".ink-text text", { opacity: 0, duration: 0.3, stagger: 0.05 }, "-=0.75");
  });

  return (
    <div ref={scope} className="w-full">
      <WideSystem />
      <TallSystem />
    </div>
  );
}

export function CountedCells({
  count,
  columns,
  caption,
}: {
  count: number;
  columns: number;
  caption: string;
}) {
  const scope = useDrawing<HTMLElement>((motion, element) => fillOnEnter(motion, element, count), [count]);

  return (
    <figure ref={scope} className="m-0">
      <div
        role="img"
        aria-label={`Drawing: ${count} cells. ${caption}`}
        className="grid w-fit max-w-full gap-1.5 sm:gap-2"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 2.5rem))` }}
      >
        {Array.from({ length: count }, (_, index) => (
          <span key={index} aria-hidden="true" className="aspect-square border border-edge p-[3px]">
            <span className="cell-fill block h-full w-full" />
          </span>
        ))}
      </div>
      <figcaption className="note mt-3">{caption}</figcaption>
    </figure>
  );
}

const OFFLINE_LABEL =
  "Drawing: an admin dashboard, a PostgreSQL database and a GPT4All model inside one boundary marked fully offline. Nothing is drawn leaving it.";

function WideOffline() {
  return (
    <svg {...svgProps} viewBox="0 0 420 260" className="hidden w-full sm:block" aria-label={OFFLINE_LABEL}>
      <rect x="8" y="30" width="404" height="194" pathLength={1} strokeDasharray="9 6" className="ink-boundary" />

      <rect x="30" y="72" width="146" height="56" pathLength={1} className="ink" />
      <rect x="30" y="156" width="146" height="40" pathLength={1} className="ink" />
      <rect x="254" y="96" width="130" height="76" pathLength={1} className="ink" />

      <polyline points="176,100 215,100 215,124 254,124" pathLength={1} className="ink" />
      <polyline points="176,176 215,176 215,146 254,146" pathLength={1} className="ink" />

      <g fill="currentColor" stroke="none" className="font-mono" fontSize="13">
        <text x="40" y="105">Admin dashboard</text>
        <text x="40" y="181">PostgreSQL</text>
        <text x="319" y="130" textAnchor="middle">
          GPT4All
        </text>
        <text x="319" y="150" textAnchor="middle" opacity="0.8">
          fully offline
        </text>
        <text x="8" y="20" opacity="0.8">
          Zero cloud data leakage
        </text>
      </g>
    </svg>
  );
}

function TallOffline() {
  return (
    <svg {...svgProps} viewBox="0 0 300 330" className="w-full sm:hidden" aria-label={OFFLINE_LABEL}>
      <rect x="6" y="28" width="288" height="294" pathLength={1} strokeDasharray="9 6" className="ink-boundary" />

      <rect x="28" y="56" width="244" height="56" pathLength={1} className="ink" />
      <rect x="28" y="148" width="244" height="56" pathLength={1} className="ink" />
      <rect x="28" y="240" width="244" height="62" pathLength={1} className="ink" />

      <line x1="150" y1="112" x2="150" y2="148" pathLength={1} className="ink" />
      <line x1="150" y1="204" x2="150" y2="240" pathLength={1} className="ink" />

      <g fill="currentColor" stroke="none" className="font-mono" fontSize="14">
        <text x="150" y="90" textAnchor="middle">
          Admin dashboard
        </text>
        <text x="150" y="182" textAnchor="middle">
          PostgreSQL
        </text>
        <text x="150" y="272" textAnchor="middle">
          GPT4All
        </text>
        <text x="150" y="292" textAnchor="middle" opacity="0.8">
          fully offline
        </text>
        <text x="6" y="18" opacity="0.8">
          Zero cloud data leakage
        </text>
      </g>
    </svg>
  );
}

export function OfflineBoundary() {
  const scope = useDrawing<HTMLElement>(drawOnEnter);

  return (
    <figure ref={scope} className="m-0">
      <WideOffline />
      <TallOffline />
      <figcaption className="note mt-3">
        Plain-language questions become dynamic database queries and visual reports, with the model running fully
        offline.
      </figcaption>
    </figure>
  );
}

const CONTRACT_LABEL =
  "Drawing: a React frontend and a NestJS backend, each joined to one shared TypeScript models package drawn between them.";

function WideContract() {
  return (
    <svg {...svgProps} viewBox="0 0 440 280" className="hidden w-full sm:block" aria-label={CONTRACT_LABEL}>
      <rect x="8" y="24" width="160" height="78" pathLength={1} className="ink" />
      <rect x="272" y="24" width="160" height="78" pathLength={1} className="ink" />
      <rect x="120" y="186" width="200" height="72" pathLength={1} className="ink" />

      <polyline points="88,102 88,222 120,222" pathLength={1} className="ink" />
      <polyline points="352,102 352,222 320,222" pathLength={1} className="ink" />

      <g fill="currentColor" stroke="none" className="font-mono" fontSize="14">
        <text x="88" y="58" textAnchor="middle">
          React frontend
        </text>
        <text x="88" y="80" textAnchor="middle" opacity="0.8">
          Triple A portal
        </text>
        <text x="352" y="58" textAnchor="middle">
          NestJS backend
        </text>
        <text x="352" y="80" textAnchor="middle" opacity="0.8">
          event driven
        </text>
        <text x="220" y="220" textAnchor="middle">
          Shared models package
        </text>
        <text x="220" y="242" textAnchor="middle" opacity="0.8">
          TypeScript
        </text>
      </g>
    </svg>
  );
}

function TallContract() {
  return (
    <svg {...svgProps} viewBox="0 0 300 320" className="w-full sm:hidden" aria-label={CONTRACT_LABEL}>
      <rect x="6" y="8" width="288" height="72" pathLength={1} className="ink" />
      <rect x="6" y="120" width="288" height="72" pathLength={1} className="ink" />
      <rect x="6" y="232" width="288" height="80" pathLength={1} className="ink" />

      <line x1="150" y1="80" x2="150" y2="120" pathLength={1} className="ink" />
      <line x1="150" y1="192" x2="150" y2="232" pathLength={1} className="ink" />

      <g fill="currentColor" stroke="none" className="font-mono" fontSize="14">
        <text x="150" y="38" textAnchor="middle">
          React frontend
        </text>
        <text x="150" y="60" textAnchor="middle" opacity="0.8">
          Triple A portal
        </text>
        <text x="150" y="150" textAnchor="middle">
          NestJS backend
        </text>
        <text x="150" y="172" textAnchor="middle" opacity="0.8">
          event driven
        </text>
        <text x="150" y="268" textAnchor="middle">
          Shared models package
        </text>
        <text x="150" y="290" textAnchor="middle" opacity="0.8">
          TypeScript
        </text>
      </g>
    </svg>
  );
}

export function SharedContract() {
  const scope = useDrawing<HTMLElement>(drawOnEnter);

  return (
    <figure ref={scope} className="m-0">
      <WideContract />
      <TallContract />
      <figcaption className="note mt-3">Both sides compile against the same types.</figcaption>
    </figure>
  );
}

export function DimensionLines({ metric }: { metric: Metric }) {
  const peak = Math.max(metric.beforeValue, metric.afterValue);
  const width = (value: number) => `${Math.max((value / peak) * 100, 1.2).toFixed(2)}%`;

  return (
    <div className="mt-4 space-y-3" role="group" aria-label={`Dimensioned from ${metric.beforeLabel} to ${metric.afterLabel}`}>
      {[
        { label: metric.beforeLabel, value: metric.beforeValue, existing: true },
        { label: metric.afterLabel, value: metric.afterValue, existing: false },
      ].map((line) => (
        <div key={line.label}>
          <p className={`font-mono text-xs ${line.existing ? "text-dim" : "text-fg"}`}>{line.label}</p>
          <div aria-hidden="true" className="relative mt-1.5 h-3">
            <div
              className={`absolute inset-y-0 left-0 border-x ${line.existing ? "border-dim" : "border-fg"}`}
              style={{ width: width(line.value) }}
            >
              <div
                className={`absolute top-1/2 w-full border-t ${line.existing ? "border-dashed border-dim" : "border-fg"}`}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const CLOSING_LABEL =
  "Drawing: the last sheet of a stack, signed Salah Wahsh over a signature rule, with its title block reading End of set.";

export function ClosingSheet() {
  const scope = useDrawing<HTMLElement>(drawOnEnter);

  return (
    <figure ref={scope} className="m-0">
      <svg {...svgProps} viewBox="0 0 364 232" className="w-full" aria-label={CLOSING_LABEL}>
        <polyline points="26,10 356,10 356,58" pathLength={1} className="ink" opacity="0.4" />
        <polyline points="18,18 348,18 348,66" pathLength={1} className="ink" opacity="0.65" />

        <rect x="10" y="26" width="330" height="190" pathLength={1} className="ink" />
        <line x1="10" y1="166" x2="340" y2="166" pathLength={1} className="ink" />
        <line x1="214" y1="166" x2="214" y2="216" pathLength={1} className="ink" />
        <line x1="30" y1="142" x2="194" y2="142" pathLength={1} className="ink" />

        <g fill="currentColor" stroke="none" className="font-mono" fontSize="16">
          <text x="30" y="197" opacity="0.8">
            Signed
          </text>
          <text x="277" y="197" textAnchor="middle">
            End of set
          </text>
        </g>

        <text x="30" y="130" fill="currentColor" stroke="none" fontSize="30" fontWeight="600" className="font-display">
          Salah Wahsh
        </text>
      </svg>
      <figcaption className="note mt-3">Illustration: the closing sheet.</figcaption>
    </figure>
  );
}

const ROUTING_LABEL =
  "Drawing: an employee report goes to a site and category step, which sends it to the site responders, or to a fallback team where that site has no responder for the category. A report that passes its deadline goes to an escalation team.";

function WideRouting() {
  return (
    <svg {...svgProps} viewBox="0 0 480 290" className="hidden w-full sm:block" aria-label={ROUTING_LABEL}>
      <rect x="8" y="12" width="160" height="58" pathLength={1} className="ink" />
      <rect x="8" y="108" width="160" height="58" pathLength={1} className="ink" />
      <rect x="8" y="204" width="160" height="58" pathLength={1} className="ink" />
      <rect x="260" y="108" width="212" height="58" pathLength={1} className="ink" />
      <rect x="260" y="204" width="212" height="58" pathLength={1} className="ink" />

      <line x1="88" y1="70" x2="88" y2="108" pathLength={1} className="ink" />
      <line x1="88" y1="166" x2="88" y2="204" pathLength={1} className="ink" />
      <line x1="168" y1="137" x2="260" y2="137" pathLength={1} className="ink" />
      <line x1="168" y1="233" x2="260" y2="233" pathLength={1} className="ink" />

      <g fill="currentColor" stroke="none" className="font-mono" fontSize="14">
        <text x="88" y="47" textAnchor="middle">
          Employee report
        </text>
        <text x="88" y="143" textAnchor="middle">
          Site + category
        </text>
        <text x="88" y="239" textAnchor="middle">
          Site responders
        </text>
        <text x="366" y="132" textAnchor="middle">
          Fallback team
        </text>
        <text x="366" y="152" textAnchor="middle" fontSize="12" opacity="0.8">
          no responder at the site
        </text>
        <text x="366" y="228" textAnchor="middle">
          Escalation team
        </text>
        <text x="366" y="248" textAnchor="middle" fontSize="12" opacity="0.8">
          deadline passed
        </text>
      </g>
    </svg>
  );
}

function TallRouting() {
  return (
    <svg {...svgProps} viewBox="0 0 300 440" className="w-full sm:hidden" aria-label={ROUTING_LABEL}>
      <rect x="44" y="8" width="212" height="52" pathLength={1} className="ink" />
      <rect x="44" y="90" width="212" height="52" pathLength={1} className="ink" />
      <rect x="44" y="172" width="212" height="52" pathLength={1} className="ink" />
      <rect x="44" y="264" width="212" height="62" pathLength={1} className="ink" />
      <rect x="44" y="358" width="212" height="62" pathLength={1} className="ink" />

      <line x1="150" y1="60" x2="150" y2="90" pathLength={1} className="ink" />
      <line x1="150" y1="142" x2="150" y2="172" pathLength={1} className="ink" />
      <polyline points="256,116 280,116 280,295 256,295" pathLength={1} className="ink" />
      <polyline points="44,198 20,198 20,389 44,389" pathLength={1} className="ink" />

      <g fill="currentColor" stroke="none" className="font-mono" fontSize="13">
        <text x="150" y="40" textAnchor="middle">
          Employee report
        </text>
        <text x="150" y="122" textAnchor="middle">
          Site + category
        </text>
        <text x="150" y="204" textAnchor="middle">
          Site responders
        </text>
        <text x="150" y="289" textAnchor="middle">
          Fallback team
        </text>
        <text x="150" y="309" textAnchor="middle" fontSize="12" opacity="0.8">
          no responder at the site
        </text>
        <text x="150" y="383" textAnchor="middle">
          Escalation team
        </text>
        <text x="150" y="403" textAnchor="middle" fontSize="12" opacity="0.8">
          deadline passed
        </text>
      </g>
    </svg>
  );
}

export function IssueRouting() {
  const scope = useDrawing<HTMLElement>(drawOnEnter);

  return (
    <figure ref={scope} className="m-0">
      <WideRouting />
      <TallRouting />
      <figcaption className="note mt-3">Simplified drawing: where an employee report goes.</figcaption>
    </figure>
  );
}
