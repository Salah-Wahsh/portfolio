import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  tone: "blue" | "white";
  figure: string;
  lede?: string;
  children: ReactNode;
};

export function Section({ id, title, tone, figure, lede, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${tone === "blue" ? "sheet-blue" : "sheet-white"} border border-edge`}
    >
      <div className="flex flex-col gap-4 border-b border-edge px-4 py-6 sm:flex-row sm:items-start sm:justify-between sm:px-6 sm:py-7">
        <div className="max-w-2xl">
          <h2 id={`${id}-title`} className="font-display text-2xl font-bold tracking-[-0.015em] sm:text-3xl">
            {title}
          </h2>
          {lede ? <p className="mt-3 text-pretty text-[0.9375rem] leading-relaxed text-dim">{lede}</p> : null}
        </div>
        <p className="field shrink-0 sm:text-right">{figure}</p>
      </div>
      <div className="px-4 py-6 sm:px-6 sm:py-8">{children}</div>
    </section>
  );
}
