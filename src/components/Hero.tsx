import { cvs, profile } from "../facts";

const base = import.meta.env.BASE_URL;

type Props = { onOpenPalette: () => void; onOpenRoleFit: () => void };

export function Hero({ onOpenPalette, onOpenRoleFit }: Props) {
  return (
    <header className="mx-auto max-w-dossier px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="label">Field dossier / {new Date().getUTCFullYear()}</p>
        <p className="inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-accent">
          <span aria-hidden="true" className="mt-[0.3rem] h-1.5 w-1.5 shrink-0 self-start rounded-full bg-accent" />
          {profile.status}
        </p>
      </div>

      <h1 className="mt-6 text-balance text-[2rem] font-semibold leading-[1.1] tracking-tight sm:text-5xl">
        {profile.name}
      </h1>
      <p className="mt-3 text-balance text-lg font-medium text-accent sm:text-xl">{profile.positioning}</p>
      <p className="mt-1 text-pretty text-base text-muted sm:text-lg">{profile.subPositioning}</p>

      <p className="mt-6 max-w-2xl text-pretty text-[0.9375rem] leading-relaxed text-ink sm:text-base">
        {profile.headline}
      </p>

      <dl className="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-3">
        {profile.roles.map((role) => (
          <div key={role.org} className="bg-card p-4">
            <dt className="label">{role.kind}</dt>
            <dd className="mt-2 text-sm font-medium leading-snug">{role.title}</dd>
            <dd className="mt-1 font-mono text-xs text-accent">{role.org}</dd>
          </div>
        ))}
        <div className="bg-card p-4">
          <dt className="label">Based in</dt>
          <dd className="mt-2 text-sm font-medium leading-snug">{profile.location}</dd>
          <dd className="mt-1 font-mono text-xs text-muted">Remote or relocating</dd>
        </div>
      </dl>

      <div className="mt-8 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={onOpenRoleFit} className="btn btn-accent">
            Role-fit brief
          </button>
          <button type="button" onClick={onOpenPalette} className="btn">
            Command palette
            <kbd className="font-mono text-[0.625rem]">Cmd K</kbd>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="label mr-1">CV</span>
          {cvs.map((cv) => (
            <a key={cv.id} href={`${base}cv/${cv.file}`} download className="btn">
              {cv.label}
            </a>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="label mr-1">Contact</span>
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
    </header>
  );
}
