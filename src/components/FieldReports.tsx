import { useRef, useState, type ReactNode } from "react";
import { fieldReports, repositories, type FieldReport } from "../facts";
import { CountedCells, DimensionLines, DisplayChain, OfflineBoundary } from "./Drawings";

const drawings: Record<string, ReactNode> = {
  noon: (
    <div className="space-y-8">
      <CountedCells count={8} columns={8} caption="8 weeks from nothing to production, across 11 releases." />
      <CountedCells
        count={27}
        columns={9}
        caption="27 permissions in one policy-based access control service, across 3 roles."
      />
    </div>
  ),
  siware: <OfflineBoundary />,
  aastmt: <CountedCells count={11} columns={11} caption="11 Software Security lab sections, written and delivered." />,
  systems: <DisplayChain />,
};

function Report({ report }: { report: FieldReport }) {
  return (
    <article>
      <h3 className="font-display text-2xl font-bold tracking-[-0.015em]">{report.org}</h3>
      <p className="mt-1 font-mono text-xs text-dim">
        {report.role} / {report.period}
      </p>
      <p className="mt-4 max-w-2xl text-pretty text-[0.9375rem] leading-relaxed">{report.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5">
        {report.stack.map((item) => (
          <li key={item} className="border border-edge px-2 py-1 font-mono text-[0.6875rem] text-dim">
            {item}
          </li>
        ))}
      </ul>
      {report.link ? (
        <a className="btn mt-5" href={report.link.href} target="_blank" rel="noreferrer noopener">
          {report.link.label}
        </a>
      ) : null}

      <div className="mt-8 grid gap-8 border-t border-edge pt-8 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-12">
        <div key={report.id} className="lg:sticky lg:top-5 lg:self-start">{drawings[report.id] ?? null}</div>

        <ol className="space-y-5">
          {report.transitions.map((transition) => (
            <li key={transition.label} className="border-t border-edge pt-5 first:border-t-0 first:pt-0">
              <p className="font-display text-base font-semibold">{transition.label}</p>
              {transition.before ? <p className="mt-2 text-sm leading-relaxed text-dim">{transition.before}</p> : null}
              <p className="mt-2 text-pretty text-sm leading-relaxed">{transition.after}</p>
              {transition.metric ? <DimensionLines metric={transition.metric} /> : null}
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}

export function FieldReports() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = fieldReports[activeIndex] ?? fieldReports[0];
  if (!active) return null;

  const focusTab = (next: number) => {
    const index = (next + fieldReports.length) % fieldReports.length;
    setActiveIndex(index);
    tabRefs.current[index]?.focus();
  };

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label="Field reports" className="flex flex-wrap gap-2">
        {fieldReports.map((report, index) => (
          <button
            key={report.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`report-tab-${report.id}`}
            aria-selected={index === activeIndex}
            aria-controls={`report-panel-${report.id}`}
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
                focusTab(fieldReports.length - 1);
              }
            }}
            className={`btn ${index === activeIndex ? "btn-solid" : ""}`}
          >
            {report.org}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`report-panel-${active.id}`} aria-labelledby={`report-tab-${active.id}`} tabIndex={0}>
        <Report report={active} />
      </div>

      <ul className="grid gap-px border border-edge bg-edge sm:grid-cols-2">
        {repositories.map((repo) => (
          <li key={repo.name} className="flex items-baseline justify-between gap-3 bg-blueprint p-4">
            <div className="min-w-0">
              <p className="font-mono text-xs font-medium">{repo.name}</p>
              <p className="mt-1 text-sm text-dim">{repo.note}</p>
            </div>
            {repo.href ? (
              <a className="btn shrink-0" href={repo.href} target="_blank" rel="noreferrer noopener">
                Repo
              </a>
            ) : (
              <span className="shrink-0 text-right font-mono text-xs text-dim">{repo.status}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
