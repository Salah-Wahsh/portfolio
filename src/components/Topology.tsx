import { useId, useState } from "react";
import { homelab, type HomelabService } from "../facts";
import { useDrawing } from "../lib/motion";

const nodes: readonly HomelabService[] = homelab.groups.flatMap((group) => group.nodes);
const nodeById: ReadonlyMap<string, HomelabService> = new Map(nodes.map((node) => [node.id, node]));
const entry = nodeById.get(homelab.entryId) ?? nodes[0];
const undrawn = homelab.containerCount - nodes.length;

const textEquivalent = [
  `A ${homelab.containerCount}-container self-hosted Docker stack on one Linux host, of which ${nodes.length} services are drawn.`,
  `${entry?.label ?? "Caddy"} is the entry layer: it terminates TLS and reverse-proxies the stack.`,
  ...homelab.groups.map(
    (group) =>
      `${group.name}: ${group.nodes.map((node) => `${node.label}, ${node.role.toLowerCase()}`).join("; ")}.`,
  ),
  `${undrawn} further containers run in the stack and are left undrawn.`,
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
      className={`node relative w-full overflow-hidden border px-3 py-2 text-left font-mono text-xs transition-colors ${
        selected ? "border-fg text-sheet" : "border-edge hover:border-fg"
      }`}
    >
      {selected ? <span aria-hidden="true" className="node-fill absolute inset-0 bg-fg" /> : null}
      <span className="relative">{node.label}</span>
    </button>
  );
}

export function Topology() {
  const [selectedId, setSelectedId] = useState<string>(homelab.entryId);
  const panelId = useId();
  const selected = nodeById.get(selectedId) ?? entry;

  const sheet = useDrawing<HTMLDivElement>(({ gsap }, element) =>
    gsap.from(".node", {
      opacity: 0,
      duration: 0.2,
      ease: "none",
      stagger: 0.06,
      scrollTrigger: { trigger: element, start: "top 85%", once: true },
    }),
  );

  const response = useDrawing<HTMLDivElement>(
    ({ gsap }) =>
      gsap.fromTo(
        ".node-fill",
        { scaleX: 0 },
        { scaleX: 1, transformOrigin: "left center", duration: 0.25, ease: "power2.out" },
      ),
    [selectedId],
  );

  return (
    <div ref={response} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
      <div ref={sheet}>
        <p className="field">Entry layer</p>
        <div className="mt-3 max-w-[11rem]">
          {entry ? (
            <NodeButton node={entry} selectedId={selectedId} onSelect={setSelectedId} panelId={panelId} />
          ) : null}
        </div>
        <p className="note mt-2">Terminates TLS and reverse-proxies the stack.</p>

        <div className="mt-6 grid gap-5 border-t border-edge pt-6 sm:grid-cols-3">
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

        <div className="mt-6 border-t border-edge pt-4">
          <p className="field">{undrawn} further containers, undrawn</p>
          <ul className="mt-3 flex flex-wrap gap-2" aria-hidden="true">
            {Array.from({ length: undrawn }, (_, index) => (
              <li key={index} className="node h-8 w-20 border border-dashed border-edge" />
            ))}
          </ul>
          <p className="note mt-3">{homelab.caption}</p>
        </div>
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
