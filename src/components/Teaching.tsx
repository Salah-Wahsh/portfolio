import { profile, teaching } from "../facts";
import { useDrawing } from "../lib/motion";
import { CountedCells } from "./Drawings";

function LabSequence() {
  const scope = useDrawing<HTMLElement>(({ gsap }, element) => {
    gsap.from(".lab-cell", {
      opacity: 0,
      duration: 0.25,
      ease: "none",
      stagger: 0.07,
      scrollTrigger: { trigger: element, start: "top 85%", once: true },
    });
  });

  return (
    <figure ref={scope} className="m-0">
      <ol className="grid gap-px border border-edge bg-edge sm:grid-cols-2">
        {teaching.labs.map((lab) => (
          <li key={lab.number} className="lab-cell bg-sheet">
            <a
              href={lab.href}
              target="_blank"
              rel="noreferrer noopener"
              className="flex h-full items-baseline gap-4 p-4 hover:bg-fg hover:text-sheet"
            >
              <span className="font-mono text-xs tracking-[0.08em]">{lab.number}</span>
              <span className="text-pretty text-sm leading-snug">{lab.title}</span>
            </a>
          </li>
        ))}
      </ol>
      <figcaption className="note mt-3">
        The published lab sequence, in teaching order. Each one opens its live page.
      </figcaption>
    </figure>
  );
}

export function Teaching() {
  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12">
        <div>
          <h3 className="font-display text-xl font-bold tracking-[-0.015em]">Three year levels</h3>
          <dl className="mt-5 space-y-5">
            {teaching.courses.map((course) => (
              <div key={course.name} className="border-t border-edge pt-4">
                <dt className="flex flex-wrap items-baseline gap-2">
                  <span className="font-display text-base font-semibold">{course.name}</span>
                  {course.code ? <span className="font-mono text-xs text-dim">{course.code}</span> : null}
                </dt>
                <dd className="field mt-1">{course.year}</dd>
                <dd className="mt-2 text-sm leading-relaxed text-dim">{course.detail}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 border-t border-edge pt-6">
            <CountedCells
              count={teaching.labSections}
              columns={6}
              caption="11 Software Security lab sections, written and delivered."
            />
          </div>
        </div>

        <div>
          <h3 className="font-display text-xl font-bold tracking-[-0.015em]">EH-AAST, the lab portal</h3>
          <p className="mt-4 max-w-2xl text-pretty text-[0.9375rem] leading-relaxed">
            Fourth years used to get their lab material as PDF handouts. I built an open-source web portal instead, with
            guided labs, cheatsheets, tooling references and an HTTP request highlighter, and I keep it running.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a className="btn btn-solid" href={profile.links.ehLab} target="_blank" rel="noreferrer noopener">
              Open the live portal
            </a>
            <a
              className="btn"
              href="https://github.com/Salah-Wahsh/EH-AAST"
              target="_blank"
              rel="noreferrer noopener"
            >
              Source
            </a>
          </div>
          <div className="mt-6">
            <LabSequence />
          </div>
        </div>
      </div>

      <div className="grid gap-8 border-t border-edge pt-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12">
        <div>
          <h3 className="font-display text-xl font-bold tracking-[-0.015em]">Beyond the timetable</h3>
          <p className="mt-4 text-pretty text-[0.9375rem] leading-relaxed text-dim">
            Before I was a teaching assistant I ran the cybersecurity track at GDSC AASTMT-Cairo, as Co-Lead and Head of
            Cybersecurity.
          </p>
        </div>
        <dl className="grid gap-px border border-edge bg-edge sm:grid-cols-2">
          {teaching.community.map((item) => (
            <div key={item.label} className="bg-sheet p-4">
              <dt className="font-display text-base font-semibold">{item.label}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-dim">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
