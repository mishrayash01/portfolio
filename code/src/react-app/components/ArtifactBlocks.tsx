import { useMemo, useState } from "react";
import { ArrowUpDown, Check, Link2 } from "lucide-react";
import {
  computeRiceScore,
  type RiceItem,
} from "@/data/artifacts";

interface ArtifactSectionHeadingProps {
  id: string;
  index: string;
  title: string;
}

export function ArtifactSectionHeading({
  id,
  index,
  title,
}: ArtifactSectionHeadingProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <div className="group flex items-start justify-between gap-3 mb-5 pb-3 border-b border-white/10 artifact-heading-row">
      <h2
        id={id}
        className="scroll-mt-28 font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#f4f3ee] flex items-baseline gap-3"
      >
        <span className="font-mono-index text-xs text-[#e5a93b] shrink-0">
          {index}
        </span>
        <span>{title}</span>
      </h2>
      <button
        type="button"
        onClick={handleCopy}
        title={`Copy link to ${title}`}
        aria-label={`Copy link to ${title}`}
        className="print:hidden inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-white/10 text-[11px] font-mono-index text-[#a1a1aa] hover:text-[#e5a93b] hover:border-[#e5a93b]/40 transition-colors shrink-0 mt-0.5"
      >
        {copied ? (
          <>
            <Check size={12} aria-hidden="true" className="text-emerald-400" />
            <span className="text-emerald-300">Copied</span>
          </>
        ) : (
          <>
            <Link2 size={12} aria-hidden="true" />
            <span className="hidden sm:inline">Link</span>
          </>
        )}
      </button>
    </div>
  );
}

type SortKey = "score" | "reach" | "impact" | "confidence" | "effort";
type TierFilter = "All" | "Ship Now" | "Next Cycle" | "Defer";

const TIER_STYLES: Record<RiceItem["tier"], string> = {
  "Ship Now":
    "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  "Next Cycle":
    "border-[#38bdf8]/40 bg-[#38bdf8]/10 text-[#38bdf8]",
  Defer:
    "border-white/20 bg-white/5 text-[#a1a1aa]",
};

export function RiceMatrixTable({ items }: { items: RiceItem[] }) {
  const [tierFilter, setTierFilter] = useState<TierFilter>("All");
  const [sortKey, setSortKey] = useState<SortKey>("score");
  const [sortDesc, setSortDesc] = useState(true);

  const rankedItems = useMemo(() => {
    const withScores = items.map((item) => ({
      ...item,
      score: computeRiceScore(item),
    }));

    const baseSorted = [...withScores].sort((a, b) => b.score - a.score);
    const rankMap = new Map<string, number>();
    baseSorted.forEach((item, idx) => rankMap.set(item.id, idx + 1));

    const filtered =
      tierFilter === "All"
        ? withScores
        : withScores.filter((item) => item.tier === tierFilter);

    filtered.sort((a, b) => {
      const diff = a[sortKey] - b[sortKey];
      return sortDesc ? -diff : diff;
    });

    return filtered.map((item) => ({
      ...item,
      rank: rankMap.get(item.id) ?? 0,
    }));
  }, [items, tierFilter, sortKey, sortDesc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDesc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortDesc(key !== "effort");
    }
  };

  const sortButtons: { key: SortKey; label: string }[] = [
    { key: "score", label: "RICE" },
    { key: "reach", label: "Reach" },
    { key: "impact", label: "Impact" },
    { key: "confidence", label: "Conf." },
    { key: "effort", label: "Effort" },
  ];

  const filters: TierFilter[] = ["All", "Ship Now", "Next Cycle", "Defer"];

  return (
    <div className="space-y-4">
      {/* Interactive filter & sort bar (hidden in print) */}
      <div className="print:hidden flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter backlog by tier"
          className="flex flex-wrap items-center gap-2"
        >
          {filters.map((tier) => {
            const active = tierFilter === tier;
            return (
              <button
                key={tier}
                type="button"
                aria-pressed={active}
                onClick={() => setTierFilter(tier)}
                className={`px-3 py-1.5 rounded text-xs font-medium border transition-colors whitespace-nowrap ${
                  active
                    ? "border-[#e5a93b] bg-[#e5a93b] text-[#09090b]"
                    : "border-white/15 bg-white/[0.03] text-[#d4d4d8] hover:border-[#e5a93b]/50"
                }`}
              >
                {tier}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-mono-index text-[#a1a1aa]">
          Showing {rankedItems.length} of {items.length} initiatives
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#0d121b]/75 artifact-card">
        <table className="w-full min-w-[760px] text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[11px] font-mono-index uppercase tracking-[0.05em] text-[#a1a1aa]">
              <th className="py-3.5 px-4 font-medium w-12">Rank</th>
              <th className="py-3.5 px-4 font-medium">Initiative &amp; Rationale</th>
              {sortButtons.map(({ key, label }) => (
                <th key={key} className="py-3.5 px-3 font-medium text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => handleSort(key)}
                    className={`inline-flex items-center gap-1 hover:text-[#e5a93b] transition-colors ${
                      sortKey === key ? "text-[#e5a93b]" : "text-[#a1a1aa]"
                    }`}
                  >
                    <span>{label}</span>
                    <ArrowUpDown size={11} aria-hidden="true" className="print:hidden" />
                  </button>
                </th>
              ))}
              <th className="py-3.5 px-4 font-medium text-right whitespace-nowrap">Tier</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.07] text-sm">
            {rankedItems.map((item) => (
              <tr
                key={item.id}
                className="align-top hover:bg-white/[0.02] transition-colors break-inside-avoid"
              >
                <td className="py-4 px-4 font-mono-index text-xs text-[#e5a93b]">
                  #{item.rank}
                </td>
                <td className="py-4 px-4 max-w-[340px]">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-display font-semibold text-[#f4f3ee]">
                      {item.initiative}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5 text-[10px] font-mono-index uppercase tracking-[0.04em]">
                    <span className="text-[#38bdf8]">{item.theme}</span>
                    <span aria-hidden="true" className="text-white/20">
                      ·
                    </span>
                    <span className="text-[#a1a1aa]">{item.evidenceStatus}</span>
                  </div>
                  <p className="text-xs leading-[1.6] text-[#a1a1aa]">
                    {item.rationale}
                  </p>
                </td>
                <td className="py-4 px-3 text-right font-mono-index text-xs text-[#d4d4d8]">
                  {item.reach}
                </td>
                <td className="py-4 px-3 text-right font-mono-index text-xs text-[#d4d4d8]">
                  {item.impact}×
                </td>
                <td className="py-4 px-3 text-right font-mono-index text-xs text-[#d4d4d8]">
                  {item.confidence}%
                </td>
                <td className="py-4 px-3 text-right font-mono-index text-xs text-[#d4d4d8]">
                  {item.effort} <span className="text-[#a1a1aa]">PM</span>
                </td>
                <td className="py-4 px-3 text-right font-mono-index text-sm font-semibold text-[#f4f3ee]">
                  {item.score.toFixed(1)}
                </td>
                <td className="py-4 px-4 text-right whitespace-nowrap">
                  <span
                    className={`inline-block rounded border px-2 py-0.5 font-mono-index text-[10px] uppercase tracking-[0.05em] ${
                      TIER_STYLES[item.tier]
                    }`}
                  >
                    {item.tier}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
