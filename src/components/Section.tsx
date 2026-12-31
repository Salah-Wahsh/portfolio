import type { ReactNode } from "react";

type Props = { id: string; index: string; title: string; lede?: string; children: ReactNode };

export function Section({ id, index, title, lede, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-rule">
      <div className="mx-auto max-w-dossier px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-8 max-w-2xl">
          <p className="label">
            {index} / {title}
          </p>
          <h2 id={`${id}-title`} className="mt-3 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h2>
          {lede ? <p className="mt-3 text-pretty text-[0.9375rem] leading-relaxed text-muted">{lede}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
