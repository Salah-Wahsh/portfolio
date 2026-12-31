import { useRef, useState, type ReactNode } from "react";
import { fieldReports, repositories, type FieldReport } from "../facts";
import { evidenceFor } from "../lib/roleFit";
import { CellGrid, DimensionLines, DisplayChain } from "./Drawings";

const drawings: Record<string, ReactNode> = {
  "noon-rbac": (
    <CellGrid count={27} columns={9} caption="27 permissions in one policy-based access control service, across 3 roles." />
  ),
  "sws-curriculum": <CellGrid count={11} columns={11} caption="11 Software Security lab sections, written and delivered." />,
  "mac-hdmi-fix": <DisplayChain />,
};

function Report({ report }: { report: FieldReport }) {
  return (
    <div className="border border-edge">
      <div className="border-b border-edge p-4 sm:p-6">
        <p className="font-mono text-xs text-dim">{report.period}</p>
        <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.01em]">{report.org}</h3>
        <p className="mt-1 text-sm text-dim">{report.role}</p>
        <p className="mt-4 max-w-2xl text-pretty text-[0.9375rem] leading-relaxed text-fg">{report.summary}</p>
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
      </div>

      <ol>
        {report.transitions.map((transition) => {
          const [source] = evidenceFor([transition.evidenceId]);
          return (
            <li key={transition.label} className="border-b border-edge p-4 last:border-b-0 sm:p-6">
              <p className="field">{transition.label}</p>
              <div className={`mt-4 grid gap-5 sm:gap-8 ${transition.before ? "sm:grid-cols-2" : ""}`}>
                {transition.before ? (
                  <div className="sm:border-r sm:border-edge sm:pr-8">
                    <p className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-dim">Before</p>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-dim">{transition.before}</p>
                  </div>
                ) : null}
                <div>
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-fg">
                    {transition.before ? "After" : "Delivered"}
                  </p>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-fg">{transition.after}</p>
                </div>
              </div>
              {transition.metric ? <DimensionLines metric={transition.metric} /> : null}
              {drawings[transition.evidenceId] ?? null}
              {source ? <p className="note mt-5 border-t border-edge pt-3">{source.context}</p> : null}
            </li>
          );
        })}
      </ol>
    </div>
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
    <div className="flex flex-col gap-5">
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
