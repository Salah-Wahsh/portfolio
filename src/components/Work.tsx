import { useRef, useState, type ReactNode } from "react";
import { work, type WorkEntry } from "../facts";
import { CountedCells, DimensionLines, OfflineBoundary, SharedContract } from "./Drawings";
import { wrapIndex } from "../lib/interactive";

const drawings: Record<string, ReactNode> = {
  noon: <CountedCells count={28} columns={7} caption="28 permissions mapped for an existing four-role policy." />,
  storktech: <SharedContract />,
  siware: <OfflineBoundary />,
};

function Sheet({ entry }: { entry: WorkEntry }) {
  return (
    <article>
      <h3 className="font-display text-2xl font-bold tracking-[-0.015em]">{entry.org}</h3>
      <p className="mt-1 font-mono text-xs text-dim">
        {entry.role} / {entry.period}
      </p>
      <p className="mt-4 max-w-2xl text-pretty text-[0.9375rem] leading-relaxed">{entry.summary}</p>

      <div className="mt-8 grid gap-8 border-t border-edge pt-8 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-12">
        <div key={entry.id} className="lg:sticky lg:top-5 lg:self-start">{drawings[entry.id] ?? null}</div>

        <ol className="space-y-5">
          {entry.points.map((point) => (
            <li key={point.label} className="border-t border-edge pt-5 first:border-t-0 first:pt-0">
              <p className="font-display text-base font-semibold">{point.label}</p>
              {point.before ? <p className="mt-2 text-sm leading-relaxed text-dim">{point.before}</p> : null}
              <p className="mt-2 text-pretty text-sm leading-relaxed">{point.after}</p>
              {point.metric ? <DimensionLines metric={point.metric} /> : null}
            </li>
          ))}
        </ol>
      </div>

      <ul className="mt-8 flex flex-wrap gap-1.5 border-t border-edge pt-6">
        {entry.stack.map((item) => (
          <li key={item} className="border border-edge px-2 py-1 font-mono text-[0.6875rem] text-dim">
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Work() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = work[activeIndex] ?? work[0];
  if (!active) return null;

  const focusTab = (next: number) => {
    const index = wrapIndex(next, work.length);
    setActiveIndex(index);
    tabRefs.current[index]?.focus();
  };

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label="Places I have built things" className="flex flex-wrap gap-2">
        {work.map((entry, index) => (
          <button
            key={entry.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`work-tab-${entry.id}`}
            aria-selected={index === activeIndex}
            aria-controls={`work-panel-${entry.id}`}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                focusTab(index + 1);
              } else if (event.key === "ArrowLeft") {
                event.preventDefault();
                focusTab(index - 1);
              } else if (event.key === "Home") {
                event.preventDefault();
                focusTab(0);
              } else if (event.key === "End") {
                event.preventDefault();
                focusTab(work.length - 1);
              }
            }}
            className={`btn ${index === activeIndex ? "btn-solid" : ""}`}
          >
            {entry.org}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`work-panel-${active.id}`} aria-labelledby={`work-tab-${active.id}`} tabIndex={0}>
        <Sheet entry={active} />
      </div>
    </div>
  );
}
