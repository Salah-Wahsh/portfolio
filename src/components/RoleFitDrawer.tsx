import { useId, useState } from "react";
import { Dialog } from "./Dialog";
import { rolePresets, type Evidence, type RolePreset } from "../facts";
import { MAX_JOB_CHARS, evidenceFor, groupMatches, matchJobDescription, type OfflineMatch } from "../lib/roleFit";
import { endpointUrl, requestRemoteBrief, type RemoteBrief } from "../lib/roleFitEndpoint";

type Outcome =
  | { kind: "preset"; preset: RolePreset; evidence: Evidence[] }
  | { kind: "job"; match: OfflineMatch }
  | { kind: "remote"; brief: RemoteBrief; compared: boolean };

const fallbackReason: Record<string, string> = {
  "rate-limited": "the proxy is rate limiting this address",
  timeout: "the proxy did not answer in time",
  error: "the proxy returned an error",
  malformed: "the proxy returned output that failed validation",
};

function EvidenceList({ items }: { items: readonly Evidence[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.id} className="border border-edge bg-sheet p-3">
          <p className="text-sm leading-relaxed text-fg">{item.claim}</p>
          <p className="field mt-2 normal-case tracking-normal">{item.context}</p>
        </li>
      ))}
    </ul>
  );
}

function UnmatchedList({ items, title }: { items: readonly string[]; title: string }) {
  return (
    <section className="border border-edge bg-sheet p-4">
      <h3 className="field">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-dim">
            <span aria-hidden="true" className="mt-[0.45rem] h-px w-3 shrink-0 bg-edge" />
            <span className="text-pretty">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RoleFitDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [jobText, setJobText] = useState("");
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const textareaId = useId();
  const proxyConfigured = endpointUrl() !== null;

  const runOffline = (preset: RolePreset | null, text: string): Outcome =>
    preset
      ? { kind: "preset", preset, evidence: evidenceFor(preset.evidenceIds) }
      : { kind: "job", match: matchJobDescription(text) };

  const submit = async (preset: RolePreset | null, text: string) => {
    setNotice(null);
    if (!proxyConfigured) {
      setOutcome(runOffline(preset, text));
      return;
    }

    setPending(true);
    const remote = await requestRemoteBrief({ preset: preset?.id ?? null, jobText: text.slice(0, MAX_JOB_CHARS) });
    setPending(false);

    if (remote.ok) {
      setOutcome({ kind: "remote", brief: remote.value, compared: text.trim().length > 0 });
      return;
    }
    setNotice(`Fell back to the offline brief because ${fallbackReason[remote.reason] ?? "the proxy was unreachable"}.`);
    setOutcome(runOffline(preset, text));
  };

  const activeMode = outcome?.kind === "remote" ? "Assisted" : "Offline";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Role-fit and mission brief"
      subtitle="Pick a role, or paste a job description to compare it against my record."
    >
      <div className="flex flex-col gap-6">
        <section
          className="border border-edge bg-sheet p-4"
          aria-label="How this brief is written"
        >
          <p className="field">Mode / {activeMode}</p>
          <p className="mt-3 text-sm leading-relaxed text-dim">
            {proxyConfigured
              ? "A small proxy of mine writes the brief from a fixed set of facts held on the server. What it returns is checked before it is shown, and anything that fails the check falls back to the brief I wrote by hand."
              : "This runs entirely in your browser. Each preset returns a brief I wrote by hand, and a pasted job description is compared against my skills and the work behind them by plain word matching. The text you paste never leaves the page."}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-dim">
            There is no fit score or percentage. Every match is shown with the work it rests on.
          </p>
        </section>

        <section aria-label="Preset roles">
          <h3 className="field">Preset roles</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {rolePresets.map((preset) => {
              const selected = outcome?.kind === "preset" && outcome.preset.id === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={selected}
                  disabled={pending}
                  onClick={() => {
                    setJobText("");
                    void submit(preset, "");
                  }}
                  className={`btn ${selected ? "btn-solid" : ""}`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </section>

        <section aria-label="Paste a job description">
          <label htmlFor={textareaId} className="field">
            Paste a job description
          </label>
          <textarea
            id={textareaId}
            value={jobText}
            maxLength={MAX_JOB_CHARS}
            rows={6}
            spellCheck={false}
            placeholder="Paste the requirements section. Matching happens on the words in it."
            onChange={(event) => setJobText(event.target.value)}
            className="mt-2 w-full resize-y border border-edge bg-sheet p-3 font-mono text-xs leading-relaxed text-fg placeholder:text-dim"
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p className="field normal-case tracking-normal">
              {jobText.length} of {MAX_JOB_CHARS} characters
            </p>
            <button
              type="button"
              className="btn btn-solid"
              disabled={pending || jobText.trim().length === 0}
              onClick={() => void submit(null, jobText)}
            >
              {pending ? "Working" : "Compare with my record"}
            </button>
          </div>
        </section>

        <div aria-live="polite" className="flex flex-col gap-6">
          {notice ? (
            <p className="border border-edge bg-sheet p-3 text-sm leading-relaxed text-fg">{notice}</p>
          ) : null}

          {outcome?.kind === "preset" ? (
            <section aria-label={outcome.preset.title} className="flex flex-col gap-4">
              <h3 className="font-display text-base font-semibold">{outcome.preset.title}</h3>
              {outcome.preset.brief.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-pretty text-sm leading-relaxed text-fg">
                  {paragraph}
                </p>
              ))}
              <h4 className="field">The work behind it</h4>
              <EvidenceList items={outcome.evidence} />
            </section>
          ) : null}

          {outcome?.kind === "remote" ? (
            <section aria-label="Generated brief" className="flex flex-col gap-4">
              <h3 className="font-display text-base font-semibold">Generated brief</h3>
              {outcome.brief.brief.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-pretty text-sm leading-relaxed text-fg">
                  {paragraph}
                </p>
              ))}
              <h4 className="field">The work it cited</h4>
              <EvidenceList items={outcome.brief.evidence} />
              {outcome.compared && outcome.brief.unmatched.length > 0 ? (
                <UnmatchedList items={outcome.brief.unmatched} title="Asked for in that description, and not in my record" />
              ) : null}
            </section>
          ) : null}

          {outcome?.kind === "job" ? (
            <section aria-label="Match result" className="flex flex-col gap-4">
              <h3 className="font-display text-base font-semibold">
                {outcome.match.matched.length} matched {outcome.match.matched.length === 1 ? "requirement" : "requirements"}
                {outcome.match.unmatched.length > 0 ? `, ${outcome.match.unmatched.length} unmatched` : ""}
              </h3>

              {outcome.match.truncated ? (
                <p className="text-sm text-dim">
                  Only the first {MAX_JOB_CHARS} characters were matched. The rest was ignored.
                </p>
              ) : null}

              {outcome.match.recognisedNothing ? (
                <p className="text-sm leading-relaxed text-dim">
                  Nothing in that text matched a term this comparison knows, in either direction. That usually means the
                  requirements are phrased in a vocabulary it does not carry, so read it as no result rather than a poor fit.
                </p>
              ) : null}

              {groupMatches(outcome.match.matched).map(([group, matches]) => (
                <div key={group}>
                  <h4 className="field">{group}</h4>
                  <div className="mt-2 space-y-3">
                    {matches.map((match) => (
                      <div key={match.term} className="border border-edge bg-sheet p-3">
                        <p className="font-mono text-xs font-medium text-fg">{match.term}</p>
                        <ul className="mt-2 space-y-2">
                          {match.evidence.map((item) => (
                            <li key={item.id} className="text-sm leading-relaxed text-dim">
                              {item.claim}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {outcome.match.unmatched.length > 0 ? (
                <UnmatchedList
                  items={outcome.match.unmatched.map((item) => item.term)}
                  title="Asked for in that description, and not in my record"
                />
              ) : null}
            </section>
          ) : null}

        </div>
      </div>
    </Dialog>
  );
}
