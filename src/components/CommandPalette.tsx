import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Dialog } from "./Dialog";
import type { Command } from "../lib/commands";

type Props = { open: boolean; onClose: () => void; commands: Command[] };

export function CommandPalette({ open, onClose, commands }: Props) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const optionId = (index: number) => `${listId}-option-${index}`;

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return commands;
    return commands.filter((command) => `${command.label} ${command.group}`.toLowerCase().includes(needle));
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  const run = (command: Command | undefined) => {
    if (!command) return;
    onClose();
    command.run();
  };

  return (
    <Dialog open={open} onClose={onClose} title="Command palette" subtitle="Type to filter. Enter runs. Escape closes." variant="centred">
      <div className="flex flex-col gap-4">
        <input
          ref={inputRef}
          type="text"
          name="command"
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-label="Search commands"
          aria-autocomplete="list"
          {...(results[active] ? { "aria-activedescendant": optionId(active) } : {})}
          value={query}
          placeholder="Search commands"
          autoComplete="off"
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActive((index) => (results.length === 0 ? 0 : (index + 1) % results.length));
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((index) => (results.length === 0 ? 0 : (index - 1 + results.length) % results.length));
            } else if (event.key === "Enter") {
              event.preventDefault();
              run(results[active]);
            }
          }}
          className="w-full border border-rule bg-card px-3 py-2.5 font-mono text-sm text-ink placeholder:text-faint"
        />

        <ul id={listId} role="listbox" aria-label="Commands" className="border border-rule bg-card">
          {results.length === 0 ? (
            <li className="px-3 py-3 text-sm text-muted">No command matches that.</li>
          ) : (
            results.map((command, index) => (
              <li
                key={command.id}
                id={optionId(index)}
                role="option"
                aria-selected={index === active}
                onMouseEnter={() => setActive(index)}
                onClick={() => run(command)}
                className={`flex cursor-pointer items-baseline justify-between gap-3 border-b border-rule px-3 py-2.5 last:border-b-0 ${
                  index === active ? "bg-accent-soft" : ""
                }`}
              >
                <span className="text-sm">{command.label}</span>
                <span className="label shrink-0">{command.hint ?? command.group}</span>
              </li>
            ))
          )}
        </ul>
      </div>
    </Dialog>
  );
}
