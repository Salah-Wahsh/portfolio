import { openSource, type Tool } from "../facts";
import { DisplayRangeIllustration, TransferIllustration, VolumeIllustration } from "./Illustrations";

const illustrations = {
  display: <DisplayRangeIllustration />,
  volume: <VolumeIllustration />,
  transfer: <TransferIllustration />,
} as const;

function ToolSheet({ tool }: { tool: Tool }) {
  return (
    <article className="grid gap-8 border-t border-edge pt-8 first:border-t-0 first:pt-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-12">
      <div>
        <h3 className="font-mono text-sm tracking-[0.04em]">{tool.name}</h3>
        <p className="mt-3 max-w-xl text-pretty font-display text-xl font-semibold leading-snug sm:text-2xl">
          {tool.annoyance}
        </p>
        <p className="mt-4 max-w-xl text-pretty text-[0.9375rem] leading-relaxed text-dim">{tool.how}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a className="btn" href={tool.href} target="_blank" rel="noreferrer noopener">
            Repository
          </a>
          <span className="field">{tool.licence} licence</span>
        </div>
      </div>
      <div className="lg:self-center">{illustrations[tool.illustration]}</div>
    </article>
  );
}

export function OpenSource() {
  return (
    <div className="flex flex-col gap-10">
      {openSource.map((tool) => (
        <ToolSheet key={tool.id} tool={tool} />
      ))}
    </div>
  );
}
