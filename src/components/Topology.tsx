import { useId, useState } from "react";
import { homelab, type HomelabService } from "../facts";

const nodes: readonly HomelabService[] = homelab.groups.flatMap((group) => group.nodes);
const nodeById: ReadonlyMap<string, HomelabService> = new Map(nodes.map((node) => [node.id as string, node]));
const entry = nodeById.get(homelab.entryId) ?? nodes[0];

const textEquivalent = [
  `A ${homelab.containerCount}-container self-hosted Docker stack on one Linux host, of which ${nodes.length} services are shown.`,
  `${entry?.label ?? "Caddy"} is the entry layer: it terminates TLS and reverse-proxies the stack.`,
  ...homelab.groups.map(
    (group) => `${group.name}: ${group.nodes.map((node) => `${node.label}, ${node.role.toLowerCase()}`).join("; ")}.`,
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
      className={`flex w-full items-baseline justify-between gap-3 border px-3 py-2 text-left transition-colors ${
        selected ? "border-accent bg-accent-soft" : "border-rule bg-card hover:border-ink"
      }`}
    >
      <span className="font-mono text-xs font-medium">{node.label}</span>
      {node.id === homelab.entryId ? (
        <span className="label shrink-0 normal-case tracking-normal">entry</span>
      ) : null}
    </button>
  );
}

export function Topology() {
  const [selectedId, setSelectedId] = useState<string>(homelab.entryId);
  const panelId = useId();
  const selected = nodeById.get(selectedId) ?? entry;

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_20rem]">
      <div className="border border-rule bg-card p-4 sm:p-5">
        <p className="label">Selected services</p>

        <div className="mt-4 grid gap-5 sm:grid-cols-3">
          {homelab.groups.map((group) => (
            <div key={group.name}>
              <p className="label normal-case tracking-normal">{group.name}</p>
              <ul className="mt-2 space-y-2">
                {group.nodes.map((node) => (
                  <li key={node.id}>
                    <NodeButton node={node} selectedId={selectedId} onSelect={setSelectedId} panelId={panelId} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-5 border-t border-rule pt-4 text-xs leading-relaxed text-faint">{homelab.caption}</p>
      </div>

      <div className="flex flex-col gap-4">
        <div id={panelId} aria-live="polite" className="border border-rule bg-card p-4">
          <p className="label">Service detail</p>
          <p className="mt-3 font-mono text-sm font-medium">{selected?.label}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{selected?.role}</p>
        </div>

        <details className="border border-rule bg-card p-4">
          <summary className="label cursor-pointer select-none">Text equivalent of the diagram</summary>
          <p className="mt-3 text-sm leading-relaxed text-muted">{textEquivalent}</p>
        </details>
      </div>
    </div>
  );
}
