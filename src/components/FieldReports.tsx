import { useRef, useState } from "react";
import { fieldReports, repositories, type FieldReport } from "../facts";
import { evidenceFor } from "../lib/roleFit";

const percent = (value: number, of: number): string => `${Math.max((value / of) * 100, 0.8).toFixed(2)}%`;

function Metric({ metric }: { metric: NonNullable<FieldReport["transitions"][number]["metric"]> }) {
  const peak = Math.max(metric.beforeValue, metric.afterValue);
  return (
    <div className="mt-3 space-y-2" role="group" aria-label={`Measured change from ${metric.beforeLabel} to ${metric.afterLabel}`}>
      {[
        { label: metric.beforeLabel, value: metric.beforeValue, tone: "bg-faint" },
        { label: metric.afterLabel, value: metric.afterValue, tone: "bg-accent" },
      ].map((bar) => (
        <div key={bar.label} className="flex items-center gap-3">
          <div className="h-2 flex-1 bg-paper">
            <div className={`h-2 ${bar.tone}`} style={{ width: percent(bar.value, peak) }} />
          </div>
          <span className="w-28 shrink-0 text-right font-mono text-xs text-ink">{bar.label}</span>
        </div>
      ))}
    </div>
  );
}

function Report({ report }: { report: FieldReport }) {
  return (
    <div className="border border-rule bg-card">
      <div className="border-b border-rule p-4 sm:p-5">
        <p className="font-mono text-xs text-accent">{report.period}</p>
        <h3 className="mt-2 text-lg font-semibold leading-tight">{report.org}</h3>
        <p className="mt-1 text-sm text-muted">{report.role}</p>
        <p className="mt-4 max-w-2xl text-pretty text-[0.9375rem] leading-relaxed text-ink">{report.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {report.stack.map((item) => (
            <li key={item} className="border border-rule px-2 py-1 font-mono text-[0.6875rem] text-muted">
              {item}
            </li>
          ))}
        </ul>
        {report.link ? (
          <a className="btn mt-4" href={report.link.href} target="_blank" rel="noreferrer noopener">
            {report.link.label}
          </a>
        ) : null}
      </div>

      <ol>
        {report.transitions.map((transition) => {
          const [source] = evidenceFor([transition.evidenceId]);
          return (
            <li key={transition.label} className="border-b border-rule p-4 last:border-b-0 sm:p-5">
              <p className="label">{transition.label}</p>
              <div className={`mt-3 grid gap-4 sm:gap-6 ${transition.before ? "sm:grid-cols-2" : ""}`}>
                {transition.before ? (
                  <div className="sm:border-r sm:border-rule sm:pr-6">
                    <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-faint">Before</p>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">{transition.before}</p>
                  </div>
                ) : null}
                <div>
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-accent">
                    {transition.before ? "After" : "Delivered"}
                  </p>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-ink">{transition.after}</p>
                </div>
              </div>
              {transition.metric ? <Metric metric={transition.metric} /> : null}
              {source ? <p className="mt-3 border-t border-rule pt-3 text-xs text-faint">{source.context}</p> : null}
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
            className={`btn ${index === activeIndex ? "btn-accent" : ""}`}
          >
            {report.org}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`report-panel-${active.id}`}
        aria-labelledby={`report-tab-${active.id}`}
        tabIndex={0}
      >
        <Report report={active} />
      </div>

      <ul className="grid gap-px border border-rule bg-rule sm:grid-cols-2">
        {repositories.map((repo) => (
          <li key={repo.name} className="flex items-baseline justify-between gap-3 bg-card p-4">
            <div className="min-w-0">
              <p className="font-mono text-xs font-medium">{repo.name}</p>
              <p className="mt-1 text-sm text-muted">{repo.note}</p>
            </div>
            {repo.href ? (
              <a className="btn shrink-0" href={repo.href} target="_blank" rel="noreferrer noopener">
                Repo
              </a>
            ) : (
              <span className="label shrink-0 text-right normal-case tracking-normal">{repo.status}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
