import { useId, useState } from "react";
import { homelab, type HomelabService } from "../facts";

const nodes: readonly HomelabService[] = homelab.groups.flatMap((group) => group.nodes);
const nodeById: ReadonlyMap<string, HomelabService> = new Map(nodes.map((node) => [node.id, node]));
const entry = nodeById.get(homelab.entryId) ?? nodes[0];

const textEquivalent = [
  `A ${homelab.containerCount}-container self-hosted Docker stack on one Linux host, of which ${nodes.length} services are drawn.`,
  `${entry?.label ?? "Caddy"} is the entry layer: it terminates TLS and reverse-proxies the stack.`,
  ...homelab.groups.map(
    (group) =>
      `${group.name}: ${group.nodes.map((node) => `${node.label}, ${node.role.toLowerCase()}`).join("; ")}.`,
  ),
].join(" ");

function NodeButton({
  node,
  selectedId,
  onSelect,
  panelId,
}: {
  node: HomelabService;
  selectedId: string;
  onSelect: (id: string) => void;
  panelId: string;
}) {
  const selected = node.id === selectedId;
  return (
    <button
      type="button"
      aria-expanded={selected}
      aria-controls={panelId}
      onClick={() => onSelect(node.id)}
      className={`w-full border border-edge px-3 py-2 text-left font-mono text-xs transition-colors ${
        selected ? "bg-fg text-sheet" : "hover:border-fg"
      }`}
    >
      {node.label}
    </button>
  );
}

export function Topology() {
  const [selectedId, setSelectedId] = useState<string>(homelab.entryId);
  const panelId = useId();
  const selected = nodeById.get(selectedId) ?? entry;

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_19rem]">
      <div>
        <div className="grid gap-6 lg:grid-cols-[11rem_1fr]">
          <div className="lg:border-r lg:border-edge lg:pr-6">
            <p className="field">Entry layer</p>
            <div className="mt-3">
              {entry ? (
                <NodeButton node={entry} selectedId={selectedId} onSelect={setSelectedId} panelId={panelId} />
              ) : null}
            </div>
            <p className="note mt-3">Terminates TLS and reverse-proxies the stack.</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {homelab.groups.map((group) => (
              <div key={group.name}>
                <p className="font-mono text-xs text-dim">{group.name}</p>
                <ul className="mt-3 space-y-2">
                  {group.nodes
                    .filter((node) => node.id !== homelab.entryId)
                    .map((node) => (
                      <li key={node.id}>
                        <NodeButton node={node} selectedId={selectedId} onSelect={setSelectedId} panelId={panelId} />
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p className="note mt-6 border-t border-edge pt-4">{homelab.caption}</p>
      </div>

      <div className="flex flex-col gap-4">
        <div id={panelId} aria-live="polite" className="border border-edge p-4">
          <p className="field">Service detail</p>
          <p className="mt-3 font-display text-base font-semibold">{selected?.label}</p>
          <p className="mt-2 text-sm leading-relaxed text-dim">{selected?.role}</p>
        </div>

        <details className="border border-edge p-4">
          <summary className="field cursor-pointer select-none">Text equivalent of the drawing</summary>
          <p className="mt-3 text-sm leading-relaxed text-dim">{textEquivalent}</p>
        </details>
      </div>
    </div>
  );
}
