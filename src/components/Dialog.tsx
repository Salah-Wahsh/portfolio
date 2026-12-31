import { useEffect, useId, useRef, type ReactNode } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  variant?: "drawer" | "centred";
  children: ReactNode;
};

const shell = {
  drawer:
    "fixed inset-y-0 left-auto right-0 m-0 h-full max-h-none w-full max-w-[42rem] border-l border-rule bg-paper p-0",
  centred:
    "fixed left-1/2 right-auto top-[8vh] m-0 max-h-[84vh] w-[calc(100%-1.5rem)] max-w-[38rem] -translate-x-1/2 border border-rule bg-paper p-0",
} as const;

export function Dialog({ open, onClose, title, subtitle, variant = "drawer", children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const subtitleId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      {...(subtitle ? { "aria-describedby": subtitleId } : {})}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
      className={`${shell[variant]} text-ink`}
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-rule bg-card px-5 py-4">
          <div className="min-w-0">
            <h2 id={titleId} className="font-mono text-sm uppercase tracking-[0.1em] text-ink">
              {title}
            </h2>
            {subtitle ? (
              <p id={subtitleId} className="mt-1 text-sm text-muted">
                {subtitle}
              </p>
            ) : null}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="label hidden sm:inline">Esc</span>
            <button type="button" onClick={onClose} className="btn">
              Close
            </button>
          </div>
        </header>
        <div tabIndex={0} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5">
          {children}
        </div>
      </div>
    </dialog>
  );
}
