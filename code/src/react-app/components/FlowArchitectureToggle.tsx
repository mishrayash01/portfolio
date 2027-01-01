import { useState } from "react";
import { GitCommitHorizontal, Layers } from "lucide-react";

export interface FlowStepNode {
  label: string;
  sublabel: string;
  accent?: "amber" | "cyan" | "emerald" | "rose";
}

interface FlowArchitectureToggleProps {
  title: string;
  userFlow: FlowStepNode[];
  architecture: FlowStepNode[];
  /** Compact mode fits neatly inside fixed aspect-video card slots (zero CLS) */
  compact?: boolean;
  defaultTab?: "flow" | "architecture";
  className?: string;
}

const ACCENT_HEX: Record<NonNullable<FlowStepNode["accent"]>, string> = {
  amber: "#e5a93b",
  cyan: "#38bdf8",
  emerald: "#34d399",
  rose: "#fb7185",
};

function InlineFlowSvg({
  nodes,
  title,
  modeLabel,
}: {
  nodes: FlowStepNode[];
  title: string;
  modeLabel: string;
}) {
  const count = nodes.length;
  const nodeW = 152;
  const nodeH = 92;
  const gap = 28;
  const padX = 20;
  const totalW = padX * 2 + count * nodeW + Math.max(0, count - 1) * gap;
  const totalH = 148;
  const startY = 28;
  const markerId = `arrow-${modeLabel.replace(/\s+/g, "-").toLowerCase()}-${title
    .replace(/[^a-z0-9]/gi, "")
    .toLowerCase()}`;

  return (
    <svg
      viewBox={`0 0 ${totalW} ${totalH}`}
      role="img"
      aria-labelledby={`${markerId}-title ${markerId}-desc`}
      className="w-full h-auto block select-none"
    >
      <title id={`${markerId}-title`}>
        {title} — {modeLabel} Diagram
      </title>
      <desc id={`${markerId}-desc`}>
        {nodes.map((n, i) => `${i + 1}. ${n.label}: ${n.sublabel}`).join("; ")}
      </desc>

      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#64748b" />
        </marker>
      </defs>

      {nodes.map((node, i) => {
        const x = padX + i * (nodeW + gap);
        const accent = ACCENT_HEX[node.accent || (i % 2 === 0 ? "amber" : "cyan")];
        const isLast = i === count - 1;
        const idxLabel = String(i + 1).padStart(2, "0");

        return (
          <g key={`${node.label}-${i}`}>
            {/* Subtle glowing top accent rail inside node */}
            <rect
              x={x}
              y={startY}
              width={nodeW}
              height={nodeH}
              rx={10}
              fill="#0d131d"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth={1}
            />
            <rect
              x={x + 12}
              y={startY}
              width={nodeW - 24}
              height={2}
              rx={1}
              fill={accent}
              opacity={0.85}
            />

            {/* Step index */}
            <text
              x={x + 14}
              y={startY + 24}
              fill={accent}
              fontSize="10"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
              letterSpacing="0.06em"
            >
              {idxLabel}
            </text>

            {/* Label */}
            <text
              x={x + 14}
              y={startY + 49}
              fill="#f4f3ee"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Bricolage Grotesque, system-ui, sans-serif"
            >
              {node.label}
            </text>

            {/* Sublabel */}
            <text
              x={x + 14}
              y={startY + 70}
              fill="#a1a1aa"
              fontSize="10"
              fontFamily="Manrope, system-ui, sans-serif"
            >
              {node.sublabel}
            </text>

            {/* Connector arrow */}
            {!isLast && (
              <line
                x1={x + nodeW + 3}
                y1={startY + nodeH / 2}
                x2={x + nodeW + gap - 5}
                y2={startY + nodeH / 2}
                stroke="#64748b"
                strokeWidth={1.5}
                markerEnd={`url(#${markerId})`}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

export default function FlowArchitectureToggle({
  title,
  userFlow,
  architecture,
  compact = false,
  defaultTab = "flow",
  className = "",
}: FlowArchitectureToggleProps) {
  const [tab, setTab] = useState<"flow" | "architecture">(defaultTab);
  const nodes = tab === "flow" ? userFlow : architecture;
  const modeLabel = tab === "flow" ? "User Flow" : "Architecture";

  return (
    <div
      className={`rounded-xl border border-white/10 bg-[#070a0f]/90 overflow-hidden ${className}`}
    >
      {/* Header toggle strip */}
      <div className="px-4 py-3 border-b border-white/10 bg-[#0d121b]/85 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-[#a1a1aa]">
          <span className="font-mono-index text-[10px] uppercase tracking-[0.06em] text-[#e5a93b]">
            {modeLabel}
          </span>
          <span aria-hidden="true" className="text-white/20">
            ·
          </span>
          <span className="truncate max-w-[180px] sm:max-w-none">{title}</span>
        </div>

        <div
          role="tablist"
          aria-label={`${title} diagram view`}
          className="inline-flex rounded-md border border-white/15 bg-[#070a0f] p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "flow"}
            onClick={() => setTab("flow")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
              tab === "flow"
                ? "bg-[#f4f3ee] text-[#09090b]"
                : "text-[#a1a1aa] hover:text-[#f4f3ee]"
            }`}
          >
            <GitCommitHorizontal size={12} aria-hidden="true" />
            <span>User Flow</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "architecture"}
            onClick={() => setTab("architecture")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
              tab === "architecture"
                ? "bg-[#f4f3ee] text-[#09090b]"
                : "text-[#a1a1aa] hover:text-[#f4f3ee]"
            }`}
          >
            <Layers size={12} aria-hidden="true" />
            <span>Architecture</span>
          </button>
        </div>
      </div>

      {/* Zero-CLS diagram body */}
      <div
        className={`w-full overflow-x-auto bg-[linear-gradient(rgba(148,163,184,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.035)_1px,transparent_1px)] bg-[size:28px_28px] ${
          compact ? "p-3 sm:p-4" : "p-4 sm:p-6"
        }`}
      >
        <div className="min-w-[680px]">
          <InlineFlowSvg nodes={nodes} title={title} modeLabel={modeLabel} />
        </div>
      </div>

      {!compact && (
        <div className="px-4 sm:px-5 py-2.5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#a1a1aa]">
          <span>
            Lightweight inline SVG · zero external charting library overhead
          </span>
          <span className="font-mono-index text-[#38bdf8]">
            {nodes.length} stages
          </span>
        </div>
      )}
    </div>
  );
}
