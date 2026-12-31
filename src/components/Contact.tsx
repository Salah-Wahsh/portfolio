import { useState } from "react";
import { cvs, profile } from "../facts";
import { copyText } from "../lib/interactive";
import { ClosingSheet } from "./Drawings";

const base = import.meta.env.BASE_URL;

const email = profile.links.email;

const confirmation = {
  idle: "",
  done: `Copied ${email} to the clipboard.`,
  failed: `Copying did not work in this browser. The address above is ${email}, ready to select.`,
} as const;

export function Contact() {
  const [copied, setCopied] = useState<keyof typeof confirmation>("idle");

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-12">
      <div>
        <p>
          <span className="field block">Email</span>
          <a
            href={`mailto:${email}`}
            className="mt-2 inline-block break-all font-display text-xl font-semibold tracking-[-0.01em] underline underline-offset-4 sm:text-2xl"
          >
            {email}
          </a>
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-2">
          <a href={`mailto:${email}`} className="btn btn-solid">
            Email me
          </a>
          <button
            type="button"
            className="btn"
            onClick={() => void copyText(email).then((ok) => setCopied(ok ? "done" : "failed"))}
          >
            Copy email
          </button>
          <a href={profile.links.linkedin} className="btn" target="_blank" rel="noreferrer noopener">
            LinkedIn
          </a>
          <a href={profile.links.github} className="btn" target="_blank" rel="noreferrer noopener">
            GitHub
          </a>
        </div>

        <p role="status" className="note mt-3 min-h-[1.5rem]">
          {confirmation[copied]}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="field mr-1">CV</span>
          {cvs.map((cv) => (
            <a key={cv.id} href={`${base}cv/${cv.file}`} download className="btn">
              {cv.label}
            </a>
          ))}
        </div>
      </div>

      <div className="lg:self-center">
        <ClosingSheet />
      </div>
    </div>
  );
}
