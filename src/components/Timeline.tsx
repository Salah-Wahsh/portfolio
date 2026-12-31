import { timeline } from "../facts";
import { evidenceFor } from "../lib/roleFit";

export function Timeline() {
  return (
    <ol className="border border-edge">
      {timeline.map((entry) => (
        <li key={`${entry.org}-${entry.period}`} className="border-b border-edge last:border-b-0">
          <div className="grid gap-4 p-4 sm:grid-cols-[14rem_1fr] sm:gap-8 sm:p-6">
            <div>
              <p className="font-mono text-xs text-dim">{entry.period}</p>
              <p className="mt-2 font-display text-lg font-bold tracking-[-0.01em]">{entry.org}</p>
              <p className="field mt-2">
                {entry.kind} / {entry.place}
              </p>
            </div>
            <div className="sm:border-l sm:border-edge sm:pl-8">
              <p className="text-sm font-medium text-fg">{entry.role}</p>
              <ul className="mt-3 space-y-2">
                {evidenceFor(entry.points).map((item) => (
                  <li key={item.id} className="flex gap-3 text-sm leading-relaxed text-dim">
                    <span aria-hidden="true" className="mt-[0.55rem] h-px w-3 shrink-0 bg-edge" />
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
