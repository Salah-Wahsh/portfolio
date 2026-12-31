import { timeline } from "../facts";
import { evidenceFor } from "../lib/roleFit";

export function Timeline() {
  return (
    <ol className="border border-rule bg-card">
      {timeline.map((entry) => (
        <li key={`${entry.org}-${entry.period}`} className="border-b border-rule last:border-b-0">
          <div className="grid gap-4 p-4 sm:grid-cols-[14rem_1fr] sm:gap-6 sm:p-5">
            <div>
              <p className="font-mono text-xs text-accent">{entry.period}</p>
              <p className="mt-2 text-base font-semibold leading-tight">{entry.org}</p>
              <p className="label mt-2">
                {entry.kind} / {entry.place}
              </p>
            </div>
            <div className="sm:border-l sm:border-rule sm:pl-6">
              <p className="text-sm font-medium text-ink">{entry.role}</p>
              <ul className="mt-3 space-y-2">
                {evidenceFor(entry.points).map((item) => (
                  <li key={item.id} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-[0.45rem] h-px w-3 shrink-0 bg-rule" />
                    <span className="text-pretty">{item.claim}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
