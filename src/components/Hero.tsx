import { cvs, profile } from "../facts";
import { SystemDrawing } from "./Drawings";

const base = import.meta.env.BASE_URL;

type Props = { onOpenPalette: () => void; onOpenRoleFit: () => void };

const titleBlock = [
  { field: "Drawn by", value: profile.name, detail: "Forward Deployed Engineer" },
  { field: "Now", value: profile.roles[0].title, detail: `${profile.roles[0].org}, full time` },
  { field: "Taught", value: profile.roles[1].title, detail: `${profile.roles[1].org}, ${profile.roles[1].period}` },
  { field: "Based in", value: profile.location, detail: "Remote or relocating" },
];

export function Hero({ onOpenPalette, onOpenRoleFit }: Props) {
  return (
    <header className="sheet-blue border border-edge">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-edge px-4 py-3 sm:px-6">
        <p className="font-mono text-xs tracking-[0.06em] text-fg">{profile.name}</p>
        <p className="flex items-center gap-2 font-mono text-xs text-dim">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-fg" />
          {profile.status}
        </p>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="px-4 py-10 sm:px-6 sm:py-14">
          <h1 className="font-display text-[2.4rem] font-bold leading-[1.02] tracking-[-0.02em] sm:text-[3.5rem] lg:text-[4rem]">
            I build it, ship it and secure it.
          </h1>

          <p className="mt-5 font-mono text-sm leading-relaxed text-dim">
            {profile.positioning}. {profile.subPositioning}.
          </p>

          <p className="mt-6 max-w-xl text-pretty text-[0.9375rem] leading-relaxed text-fg sm:text-base">
            {profile.headline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <button type="button" onClick={onOpenRoleFit} className="btn btn-solid">
              See how I fit your role
            </button>
            <button type="button" onClick={onOpenPalette} className="btn">
              Commands
              <kbd className="border border-edge px-1 py-0.5 font-mono text-[0.625rem]">Cmd K</kbd>
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="field mr-1">CV</span>
            {cvs.map((cv) => (
              <a key={cv.id} href={`${base}cv/${cv.file}`} download className="btn">
                {cv.label}
              </a>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="field mr-1">Contact</span>
            <a href={profile.links.github} className="btn" rel="noreferrer noopener" target="_blank">
              GitHub
            </a>
            <a href={profile.links.linkedin} className="btn" rel="noreferrer noopener" target="_blank">
              LinkedIn
            </a>
            <a href={`mailto:${profile.links.email}`} className="btn">
              Email
            </a>
          </div>
        </div>

        <div className="flex flex-col border-t border-edge px-4 py-8 sm:px-6 lg:border-l lg:border-t-0 lg:py-10">
          <p className="field">The noon workforce product</p>
          <div className="mt-5 flex flex-1 items-center justify-center">
            <SystemDrawing />
          </div>
        </div>
      </div>

      <dl className="grid gap-px border-t border-edge bg-edge sm:grid-cols-2 lg:grid-cols-4">
        {titleBlock.map((cell) => (
          <div key={cell.field} className="bg-blueprint px-4 py-4 sm:px-6">
            <dt className="field">{cell.field}</dt>
            <dd className="mt-2 text-sm font-medium leading-snug">{cell.value}</dd>
            <dd className="mt-1 font-mono text-xs text-dim">{cell.detail}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
