import type { ArchitectureEdge, ArchitectureNode } from "@/data/portfolio";

interface ArchitectureDiagramProps {
  title: string;
  summary: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}

const layerStyle: Record<
  ArchitectureNode["layer"],
  { badge: string; border: string }
> = {
  client: {
    badge: "CLIENT / EDGE INPUT",
    border: "border-neutral-300 bg-white",
  },
  edge: {
    badge: "GATEWAY / BROKER",
    border: "border-blue-200 bg-blue-50/40",
  },
  service: {
    badge: "COMPUTE / WORKER",
    border: "border-neutral-300 bg-neutral-50",
  },
  data: {
    badge: "PERSISTENCE",
    border: "border-neutral-400 bg-white",
  },
  ml: {
    badge: "ML / EVALUATION",
    border: "border-blue-300 bg-blue-50/60",
  },
};

export function ArchitectureDiagram({
  title,
  summary,
  nodes,
  edges,
}: ArchitectureDiagramProps) {
  const nodeMap = new Map(nodes.map((node) => [node.id, node]));

  return (
    <div className="rounded-lg border border-border bg-background p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
            System Topology
          </p>
          <h3 className="text-sm font-semibold text-foreground">
            {title} — Data & Control Flow
          </h3>
        </div>
        <span className="font-mono text-xs text-subtle">
          {nodes.length} components · {edges.length} links
        </span>
      </div>

      {/* Responsive structured block diagram with directional SVG connectors */}
      <div
        role="img"
        aria-label={`System architecture diagram for ${title}: ${summary}`}
        className="overflow-x-auto pb-2"
      >
        <div className="flex min-w-max flex-col items-stretch gap-3 md:flex-row md:items-center">
          {nodes.map((node, idx) => {
            const style = layerStyle[node.layer];
            const outgoingEdge = edges.find((e) => e.from === node.id);

            return (
              <div
                key={node.id}
                className="flex flex-col items-center gap-2 md:flex-row"
              >
                <div
                  className={`w-full min-w-[164px] rounded-md border px-3.5 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)] md:w-44 ${style.border}`}
                >
                  <p className="font-mono text-[10px] font-medium tracking-wider text-subtle">
                    {style.badge}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {node.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">
                    {node.sublabel}
                  </p>
                </div>

                {idx < nodes.length - 1 && (
                  <div className="flex flex-col items-center justify-center px-1 text-subtle">
                    {/* Mobile vertical arrow */}
                    <svg
                      width="16"
                      height="24"
                      viewBox="0 0 16 24"
                      fill="none"
                      className="md:hidden"
                      aria-hidden="true"
                    >
                      <path
                        d="M8 2V20M8 20L3 15M8 20L13 15"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {/* Desktop horizontal arrow */}
                    <svg
                      width="36"
                      height="16"
                      viewBox="0 0 36 16"
                      fill="none"
                      className="hidden md:block"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 8H33M33 8L27 3M33 8L27 13"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {outgoingEdge?.label && (
                      <span className="max-w-[110px] truncate text-center font-mono text-[10px] text-subtle">
                        {outgoingEdge.label}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Explicit Link Matrix for complex multi-branch topologies */}
      <div className="mt-5 border-t border-border pt-4">
        <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-subtle">
          Component Interactions
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {edges.map((edge, idx) => (
            <div
              key={`${edge.from}-${edge.to}-${idx}`}
              className="flex items-center justify-between gap-2 rounded border border-border bg-background px-3 py-2 font-mono text-xs"
            >
              <span className="truncate text-foreground">
                {nodeMap.get(edge.from)?.label ?? edge.from} →{" "}
                {nodeMap.get(edge.to)?.label ?? edge.to}
              </span>
              {edge.label && (
                <span className="shrink-0 text-[11px] text-accent">
                  {edge.label}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">{summary}</p>
    </div>
  );
}
