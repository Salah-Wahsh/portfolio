import { useState } from "react";
import type { FieldReport } from "../facts";
import { BEFORE_SQUARES, SQUARE_MB, drawOnEnter, fillOnEnter, filledSquares, useDrawing } from "../lib/motion";

const SYSTEM_LABEL =
  "Drawing: a React Native mobile app in English and Arabic, and Next.js operations and admin portals, both drawn onto a FastAPI backend. A dimension line measures 8 weeks to production, over 11 releases.";

type Metric = NonNullable<FieldReport["transitions"][number]["metric"]>;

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
          8 weeks to production, 11 releases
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
        <text x="16" y="201" fontSize="12" opacity="0.8" className="font-mono">
          React Native, Expo
        </text>
        <text x="16" y="338" fontSize="15" fontWeight="600" className="font-display">
          Operations and admin portals
        </text>
        <text x="16" y="357" fontSize="12" opacity="0.8" className="font-mono">
          Next.js App Router
        </text>
        <text x="170" y="436" fontSize="15" fontWeight="600" textAnchor="middle" className="font-display">
          FastAPI backend
        </text>
        <text x="170" y="455" fontSize="12" opacity="0.8" textAnchor="middle" className="font-mono">
          Python
        </text>
        <text x="160" y="512" fontSize="12" opacity="0.8" textAnchor="middle" className="font-mono">
          8 weeks, 11 releases
        </text>
      </g>
    </svg>
  );
}

export function SystemDrawing() {
  const scope = useDrawing<HTMLDivElement>(({ gsap }) => {
    gsap
      .timeline()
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

export function MemorySquares() {
  const [override, setOverride] = useState<boolean | null>(null);
  const [scrolled, setScrolled] = useState(BEFORE_SQUARES);

  const scope = useDrawing<HTMLElement>(({ ScrollTrigger }, element) => {
    let last = BEFORE_SQUARES;
    ScrollTrigger.create({
      trigger: element,
      start: "top 70%",
      end: "top 20%",
      onUpdate: (self) => {
        const next = filledSquares(self.progress);
        if (next === last) return;
        last = next;
        setScrolled(next);
      },
    });
  });

  const streamed = override ?? scrolled === 1;
  const filled = override === null ? scrolled : override ? 1 : BEFORE_SQUARES;
  const reading = streamed
    ? `the same import held under ${SQUARE_MB} MB once the pipeline streamed it, one square`
    : `importing 200,000 rows held about 6 GB in memory, ${filled} of ${BEFORE_SQUARES} squares`;

  return (
    <figure ref={scope} className="m-0 grid gap-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-12">
      <div className="lg:self-center">
        <p className="field">Detail: import memory</p>
        <figcaption
          aria-live="polite"
          className="mt-4 text-pretty font-display text-2xl font-semibold leading-snug sm:text-3xl"
        >
          {streamed
            ? "Streaming the same 200,000-row import holds it under 80 MB."
            : "Importing 200,000 rows held about 6 GB in memory."}
        </figcaption>
        <p className="note mt-4">
          One square = {SQUARE_MB} MB. About {BEFORE_SQUARES} squares before, one after.
        </p>
        <div className="mt-6 flex" role="group" aria-label="Import memory, before or after">
          {[
            { label: "Before", value: false },
            { label: "After", value: true },
          ].map((option) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={override === option.value}
              onClick={() => setOverride(option.value)}
              className={`btn -ml-px first:ml-0 ${override === option.value ? "btn-solid" : ""}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div
        role="img"
        aria-label={`Drawing: ${reading}.`}
        className="grid grid-cols-[repeat(11,minmax(0,1fr))] gap-1.5 sm:gap-2"
      >
        {Array.from({ length: BEFORE_SQUARES }, (_, index) => (
          <span
            key={index}
            aria-hidden="true"
            className={`aspect-square border border-edge transition-colors duration-200 ${
              index < filled ? "bg-accent" : ""
            }`}
          />
        ))}
      </div>
    </figure>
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
        className="grid gap-1.5 sm:gap-2"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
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

export function OfflineBoundary() {
  const scope = useDrawing<HTMLElement>(drawOnEnter);

  return (
    <figure ref={scope} className="m-0">
      <svg
        {...svgProps}
        viewBox="0 0 420 260"
        className="w-full"
        aria-label="Drawing: a dashboard, a GPT4All model and a PostgreSQL database inside one boundary marked fully offline. Nothing is drawn leaving it."
      >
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
      <figcaption className="note mt-3">
        Plain-language questions become dynamic database queries and visual reports, with the model running fully
        offline.
      </figcaption>
    </figure>
  );
}

export function DisplayChain() {
  const scope = useDrawing<HTMLElement>(drawOnEnter);

  return (
    <figure ref={scope} className="m-0">
      <svg
        {...svgProps}
        viewBox="0 0 420 180"
        className="w-full"
        aria-label="Drawing: an Apple Silicon Mac joined over HDMI to an external display, with colour range, gamma and refresh rate called out."
      >
        <rect x="8" y="48" width="108" height="68" pathLength={1} className="ink" />
        <line x1="8" y1="106" x2="116" y2="106" pathLength={1} className="ink" />
        <line x1="116" y1="82" x2="250" y2="82" pathLength={1} className="ink" />
        <rect x="250" y="30" width="162" height="104" pathLength={1} className="ink" />
        <line x1="250" y1="48" x2="412" y2="48" pathLength={1} className="ink" />

        <g fill="currentColor" stroke="none" className="font-mono" fontSize="13">
          <text x="8" y="140">Apple Silicon Mac</text>
          <text x="183" y="74" textAnchor="middle" opacity="0.8">
            HDMI
          </text>
          <text x="250" y="158">External display</text>
        </g>
      </svg>
      <dl className="note mt-4 grid gap-2 sm:grid-cols-3">
        {[
          ["Colour range", "limited YCbCr to full"],
          ["Gamma", "corrected from 1.961 TV"],
          ["Refresh rate", "unlocked from 60 Hz"],
        ].map(([term, detail]) => (
          <div key={term} className="border-t border-edge pt-2">
            <dt className="text-fg">{term}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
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
