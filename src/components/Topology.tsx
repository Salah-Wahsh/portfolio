import { useId, useState } from "react";
import { homelab } from "../facts";

type Node = (typeof homelab.nodes)[number];

const nodeById: ReadonlyMap<string, Node> = new Map(homelab.nodes.map((node) => [node.id as string, node]));
const caddy = homelab.nodes[0];
const proxied = new Set<string>(homelab.edges.map((edge) => edge.to));
const standalone = homelab.nodes.filter((node) => node.id !== "caddy" && !proxied.has(node.id));

const relationships = (node: Node): string[] => {
  if (node.id === "caddy") {
    return homelab.edges.map((edge) => `Fronts ${nodeById.get(edge.to)?.label ?? edge.to}, ${edge.label}.`);
  }
  const incoming = homelab.edges.filter((edge) => edge.to === node.id);
  if (incoming.length > 0) return incoming.map((edge) => `Reached through Caddy, ${edge.label}.`);
  return ["No routing relationship for this service is described in the source material, so none is drawn."];
};

const textEquivalent = [
  `A ${homelab.containerCount}-container self-hosted Docker stack on one Linux host. ${homelab.nodes.length} services are shown.`,
  `Caddy is the edge: it terminates TLS and reverse-proxies ${homelab.edges.length} of the services shown, namely ${homelab.edges
    .map((edge) => nodeById.get(edge.to)?.label ?? edge.to)
    .join(", ")}.`,
  `${standalone.map((node) => node.label).join(" and ")} are part of the same stack, but the source material describes no routing relationship for them, so no connection is drawn.`,
].join(" ");

function NodeButton({
  node,
  selectedId,
  onSelect,
  panelId,
}: {
  node: Node;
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
      <span className="label shrink-0 normal-case tracking-normal">{node.tier}</span>
    </button>
  );
}

export function Topology() {
  const [selectedId, setSelectedId] = useState<string>("caddy");
  const panelId = useId();
  const selected = nodeById.get(selectedId) ?? caddy;

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_20rem]">
      <div className="border border-rule bg-card p-4 sm:p-5">
        <p className="label">Topology / selected services</p>

        <div className="mt-4">
          <NodeButton node={caddy} selectedId={selectedId} onSelect={setSelectedId} panelId={panelId} />
          <ul className="ml-3 border-l border-rule pl-0">
            {homelab.edges.map((edge) => {
              const node = nodeById.get(edge.to);
              if (!node) return null;
              return (
                <li key={edge.to} className="relative pl-5 pt-2">
                  <span aria-hidden="true" className="absolute left-0 top-[1.55rem] h-px w-5 bg-rule" />
                  <NodeButton node={node} selectedId={selectedId} onSelect={setSelectedId} panelId={panelId} />
                </li>
              );
            })}
          </ul>
        </div>

        <p className="label mt-6">No routing relationship described</p>
        <ul className="mt-2 space-y-2">
          {standalone.map((node) => (
            <li key={node.id}>
              <NodeButton node={node} selectedId={selectedId} onSelect={setSelectedId} panelId={panelId} />
            </li>
          ))}
        </ul>

        <p className="mt-5 border-t border-rule pt-4 text-xs leading-relaxed text-faint">{homelab.caption}</p>
      </div>

      <div className="flex flex-col gap-4">
        <div id={panelId} aria-live="polite" className="border border-rule bg-card p-4">
          <p className="label">Service detail</p>
          <p className="mt-3 font-mono text-sm font-medium">{selected.label}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{selected.role}</p>
          <ul className="mt-3 space-y-2 border-t border-rule pt-3">
            {relationships(selected).map((line) => (
              <li key={line} className="text-sm leading-relaxed text-muted">
                {line}
              </li>
            ))}
          </ul>
        </div>

        <details className="border border-rule bg-card p-4">
          <summary className="label cursor-pointer select-none">Text equivalent of the diagram</summary>
          <p className="mt-3 text-sm leading-relaxed text-muted">{textEquivalent}</p>
        </details>
      </div>
    </div>
  );
}
