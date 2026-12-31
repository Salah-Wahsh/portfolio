import { useState, type CSSProperties } from "react";
import type { FieldReport } from "../facts";

const SQUARE_MB = 80;
const BEFORE_SQUARES = 77;

const SYSTEM_LABEL =
  "Drawing: a React Native mobile app in English and Arabic, and Next.js operations and admin portals, both drawn onto a FastAPI backend. A dimension line measures 8 weeks to production, over 11 releases.";

type Metric = NonNullable<FieldReport["transitions"][number]["metric"]>;

const delay = (seconds: number): CSSProperties => ({ "--delay": `${seconds}s` }) as CSSProperties;

function WideSystem() {
  return (
    <svg
      viewBox="0 0 600 450"
      className="hidden w-full max-w-[34rem] sm:block"
      role="img"
      aria-label={SYSTEM_LABEL}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      <rect x="26" y="40" width="74" height="124" pathLength={1} className="drawn" />
      <line x1="48" y1="54" x2="78" y2="54" pathLength={1} className="drawn" style={delay(0.1)} />

      <rect x="26" y="232" width="152" height="100" pathLength={1} className="drawn" style={delay(0.15)} />
      <line x1="26" y1="252" x2="178" y2="252" pathLength={1} className="drawn" style={delay(0.25)} />

      <rect x="330" y="150" width="152" height="104" pathLength={1} className="drawn" style={delay(0.3)} />

      <polyline points="100,102 262,102 262,180 330,180" pathLength={1} className="drawn" style={delay(0.5)} />
      <polyline points="178,282 262,282 262,224 330,224" pathLength={1} className="drawn" style={delay(0.58)} />

      <line x1="26" y1="416" x2="26" y2="436" pathLength={1} className="drawn" style={delay(0.8)} />
      <line x1="482" y1="416" x2="482" y2="436" pathLength={1} className="drawn" style={delay(0.8)} />
      <line x1="26" y1="426" x2="482" y2="426" pathLength={1} className="drawn" style={delay(0.85)} />

      <g fill="currentColor" stroke="none" fontSize="16" fontWeight="600" className="font-display">
        <text x="26" y="192" className="drawn-label" style={delay(0.4)}>
          Mobile app, EN and AR
        </text>
        <text x="26" y="360" className="drawn-label" style={delay(0.5)}>
          Operations and admin portals
        </text>
        <text x="406" y="196" textAnchor="middle" className="drawn-label" style={delay(0.6)}>
          FastAPI backend
        </text>
      </g>

      <g fill="currentColor" stroke="none" fontSize="13" opacity="0.8" className="font-mono">
        <text x="26" y="212" className="drawn-label" style={delay(0.45)}>
          React Native, Expo
        </text>
        <text x="26" y="380" className="drawn-label" style={delay(0.55)}>
          Next.js App Router
        </text>
        <text x="406" y="217" textAnchor="middle" className="drawn-label" style={delay(0.65)}>
          Python
        </text>
        <text x="254" y="410" textAnchor="middle" className="drawn-label" style={delay(1)}>
          8 weeks to production, 11 releases
        </text>
      </g>
    </svg>
  );
}

function TallSystem() {
  return (
    <svg
      viewBox="0 0 320 465"
      className="w-full sm:hidden"
      role="img"
      aria-label={SYSTEM_LABEL}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      <rect x="16" y="24" width="56" height="92" pathLength={1} className="drawn" />
      <line x1="32" y1="34" x2="56" y2="34" pathLength={1} className="drawn" style={delay(0.1)} />

      <rect x="16" y="178" width="120" height="74" pathLength={1} className="drawn" style={delay(0.15)} />
      <line x1="16" y1="194" x2="136" y2="194" pathLength={1} className="drawn" style={delay(0.25)} />

      <rect x="70" y="330" width="180" height="72" pathLength={1} className="drawn" style={delay(0.3)} />

      <polyline points="72,70 244,70 244,330" pathLength={1} className="drawn" style={delay(0.5)} />
      <polyline points="136,215 244,215" pathLength={1} className="drawn" style={delay(0.58)} />

      <line x1="16" y1="434" x2="16" y2="452" pathLength={1} className="drawn" style={delay(0.8)} />
      <line x1="304" y1="434" x2="304" y2="452" pathLength={1} className="drawn" style={delay(0.8)} />
      <line x1="16" y1="443" x2="304" y2="443" pathLength={1} className="drawn" style={delay(0.85)} />

      <g fill="currentColor" stroke="none" fontSize="14" fontWeight="600" className="font-display">
        <text x="16" y="138" className="drawn-label" style={delay(0.4)}>
          Mobile app, EN and AR
        </text>
        <text x="16" y="276" className="drawn-label" style={delay(0.5)}>
          Operations and admin portals
        </text>
        <text x="160" y="362" textAnchor="middle" className="drawn-label" style={delay(0.6)}>
          FastAPI backend
        </text>
      </g>

      <g fill="currentColor" stroke="none" fontSize="12" opacity="0.8" className="font-mono">
        <text x="16" y="156" className="drawn-label" style={delay(0.45)}>
          React Native, Expo
        </text>
        <text x="16" y="294" className="drawn-label" style={delay(0.55)}>
          Next.js App Router
        </text>
        <text x="160" y="383" textAnchor="middle" className="drawn-label" style={delay(0.65)}>
          Python
        </text>
        <text x="160" y="426" textAnchor="middle" className="drawn-label" style={delay(1)}>
          8 weeks, 11 releases
        </text>
      </g>
    </svg>
  );
}

export function SystemDrawing() {
  return (
    <>
      <WideSystem />
      <TallSystem />
    </>
  );
}

export function MemorySquares() {
  const [streamed, setStreamed] = useState(false);
  const filled = streamed ? 1 : BEFORE_SQUARES;
  const reading = streamed
    ? `one square, the same import held under ${SQUARE_MB} MB once the pipeline streamed it`
    : `${BEFORE_SQUARES} squares, importing 200,000 rows held about 6 GB in memory`;

  return (
    <figure className="m-0 grid gap-8 lg:grid-cols-[1fr_minmax(0,21rem)] lg:items-center lg:gap-10">
      <div>
        <p className="field">Detail: import memory</p>
        <figcaption
          aria-live="polite"
          className="mt-4 max-w-xl text-pretty font-display text-xl font-semibold leading-snug sm:text-2xl"
        >
          {streamed
            ? `Streaming the same 200,000-row import holds it under ${SQUARE_MB} MB. One square.`
            : `Importing 200,000 rows held about 6 GB in memory. About ${BEFORE_SQUARES} squares.`}
        </figcaption>
        <p className="note mt-4">One square = {SQUARE_MB} MB.</p>
        <div className="mt-6 flex" role="group" aria-label="Import memory, before or after">
          {[
            { label: "Before", value: false },
            { label: "After", value: true },
          ].map((option) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={streamed === option.value}
              onClick={() => setStreamed(option.value)}
              className={`btn -ml-px first:ml-0 ${streamed === option.value ? "btn-solid" : ""}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div
        role="img"
        aria-label={`Drawing: ${reading}.`}
        className="grid max-w-[21rem] grid-cols-[repeat(11,minmax(0,1fr))] gap-1.5"
      >
        {Array.from({ length: BEFORE_SQUARES }, (_, index) => (
          <span
            key={index}
            aria-hidden="true"
            className={`aspect-square border border-edge transition-colors duration-300 ${
              index < filled ? "bg-accent" : ""
            }`}
          />
        ))}
      </div>
    </figure>
  );
}

export function CellGrid({ count, columns, caption }: { count: number; columns: number; caption: string }) {
  return (
    <figure className="m-0 mt-5">
      <div
        role="img"
        aria-label={`Drawing: ${count} cells. ${caption}`}
        className="grid max-w-sm gap-1.5"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: count }, (_, index) => (
          <span key={index} aria-hidden="true" className="aspect-square border border-edge" />
        ))}
      </div>
      <figcaption className="note mt-3">{caption}</figcaption>
    </figure>
  );
}

export function DisplayChain() {
  return (
    <figure className="m-0 mt-5">
      <svg
        viewBox="0 0 440 130"
        className="w-full max-w-md"
        role="img"
        aria-label="Drawing: an Apple Silicon Mac joined over HDMI to an external display."
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      >
        <rect x="8" y="34" width="112" height="70" />
        <line x1="8" y1="94" x2="120" y2="94" />
        <line x1="120" y1="69" x2="262" y2="69" />
        <rect x="262" y="18" width="170" height="102" />
        <line x1="262" y1="36" x2="432" y2="36" />
      </svg>
      <figcaption className="note mt-3">Apple Silicon Mac, over HDMI, to an external display.</figcaption>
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
    <div className="mt-5 space-y-4" role="group" aria-label={`Dimensioned from ${metric.beforeLabel} to ${metric.afterLabel}`}>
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
