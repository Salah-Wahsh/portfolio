import { useId, useState } from "react";
import { TRANSFER_STEPS, attenuationDb, headphoneLevel, signalRange, transferState } from "../lib/interactive";

function FixToggle({ on, onChange, label }: { on: boolean; onChange: (next: boolean) => void; label: string }) {
  return (
    <button type="button" aria-pressed={on} onClick={() => onChange(!on)} className={`btn ${on ? "btn-solid" : ""}`}>
      {label}
    </button>
  );
}

const AXIS_X = 20;
const AXIS_WIDTH = 380;
const atLevel = (level: number) => AXIS_X + (level / 255) * AXIS_WIDTH;
const steps = Array.from({ length: 16 }, (_, index) => index / 15);

export function DisplayRangeIllustration() {
  const [fixed, setFixed] = useState(false);
  const [low, high] = signalRange(fixed);
  const left = atLevel(low);
  const right = atLevel(high);
  const stepWidth = (right - left) / steps.length;

  return (
    <figure className="m-0">
      <svg
        viewBox="0 0 420 110"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.25}
        role="img"
        aria-label={`Illustration: the signal an external display receives over HDMI, drawn inside the 0 to 255 scale the panel can show. ${
          fixed
            ? "After the fix the signal covers the whole scale, so the ramp reaches true black and true white."
            : "Before the fix the signal covers only 16 to 235, so the ramp never reaches black or white and the ends of the scale stay empty."
        }`}
        className="w-full"
      >
        <rect x={AXIS_X} y="10" width={AXIS_WIDTH} height="62" strokeDasharray="5 4" opacity="0.6" />

        <g stroke="none">
          {steps.map((position, index) => {
            const level = Math.round(low + (high - low) * position);
            return (
              <rect
                key={index}
                x={left + index * stepWidth}
                y={10}
                width={stepWidth + 0.5}
                height={62}
                fill={`rgb(${level} ${level} ${level})`}
              />
            );
          })}
        </g>
        <rect x={left} y="10" width={right - left} height="62" />

        <line x1={left} y1="82" x2={left} y2="100" />
        <line x1={right} y1="82" x2={right} y2="100" />
        <line x1={left} y1="91" x2={right} y2="91" />
      </svg>

      <p className="note mt-2" aria-live="polite">
        Signal: {low} to {high} of the 0 to 255 the panel can show.{" "}
        {fixed ? "Full-range RGB, so black is black." : "Limited-range YCbCr, so black arrives as dark grey."}
      </p>

      <div className="mt-4">
        <FixToggle on={fixed} onChange={setFixed} label={fixed ? "Fix applied" : "Apply the fix"} />
      </div>
      <figcaption className="note mt-3">
        Illustration, not live output: the utility switches the display mode and rebuilds the colour profile.
      </figcaption>
    </figure>
  );
}

export function VolumeIllustration() {
  const [slider, setSlider] = useState(35);
  const [fixed, setFixed] = useState(false);
  const sliderId = useId();
  const level = headphoneLevel(slider, fixed);
  const db = attenuationDb(slider, fixed);

  return (
    <figure className="m-0">
      <div className="border border-edge p-5">
        <label htmlFor={sliderId} className="field">
          System volume, {slider}%
        </label>
        <input
          id={sliderId}
          type="range"
          min={0}
          max={100}
          step={1}
          value={slider}
          onChange={(event) => setSlider(Number(event.target.value))}
          className="mt-3 w-full"
        />

        <p className="field mt-6">Reaching the headphones</p>
        <div aria-hidden="true" className="mt-2 flex items-center gap-4">
          <div className="h-6 flex-1 border border-edge p-[3px]">
            <div className="h-full bg-fg transition-[width] duration-150" style={{ width: `${level}%` }} />
          </div>
          <p className="w-16 shrink-0 text-right font-display text-xl font-bold leading-none">{level}%</p>
        </div>

        <p aria-live="polite" className="mt-4 text-sm leading-relaxed text-dim">
          {fixed
            ? `${db} dB applied in software, so the headphones play at ${level}%.`
            : `The slider says ${slider}%, and the headphones still play at ${level}%.`}
        </p>

        <div className="mt-5">
          <FixToggle on={fixed} onChange={setFixed} label={fixed ? "Fix running" : "Run the fix"} />
        </div>
      </div>
      <figcaption className="note mt-3">
        Illustration, not live audio: nothing plays, and the bar stands in for what reaches the headphones.
      </figcaption>
    </figure>
  );
}

export function TransferIllustration() {
  const [step, setStep] = useState(0);
  const [unplugged, setUnplugged] = useState(false);
  const { partPercent, committed, note } = transferState(step, unplugged);
  const atEnd = step >= TRANSFER_STEPS.length;

  const advance = () => {
    setUnplugged(false);
    setStep((current) => (current >= TRANSFER_STEPS.length ? 0 : current + 1));
  };

  return (
    <figure className="m-0">
      <div className="border border-edge p-5">
        <p className="field">Destination folder</p>
        <ul className="mt-3 space-y-2">
          <li className="flex items-center gap-3 border border-edge px-3 py-2">
            <span className="w-[9.5rem] shrink-0 font-mono text-xs">photo.heic.part</span>
            <span className="h-3 flex-1 border border-edge p-px">
              <span className="block h-full bg-fg transition-[width] duration-200" style={{ width: `${partPercent}%` }} />
            </span>
          </li>
          <li
            className={`flex items-center gap-3 border px-3 py-2 ${committed ? "border-fg" : "border-dashed border-edge opacity-50"}`}
          >
            <span className="w-[9.5rem] shrink-0 font-mono text-xs">photo.heic</span>
            <span className="font-mono text-xs text-dim">{committed ? "whole" : "not there yet"}</span>
          </li>
        </ul>

        <p aria-live="polite" className="mt-4 text-sm leading-relaxed text-dim">
          {note}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" onClick={advance} className="btn btn-solid">
            {atEnd ? "Start again" : "Next step"}
          </button>
          <button
            type="button"
            disabled={atEnd || step === 0}
            onClick={() => setUnplugged(true)}
            className="btn"
          >
            Pull the cable
          </button>
        </div>
      </div>
      <figcaption className="note mt-3">
        Illustration, not a live transfer: it steps through what the tool does to keep a cancelled copy from
        leaving a corrupt file.
      </figcaption>
    </figure>
  );
}
