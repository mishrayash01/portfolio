import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  ChevronDown,
  Compass,
  GitBranch,
  Lightbulb,
  Link2,
  Users,
} from "lucide-react";
import type {
  MetricSourceType,
  ProjectCaseStudy,
} from "@/data/portfolio";
import FlowArchitectureToggle, {
  type FlowStepNode,
} from "@/react-app/components/FlowArchitectureToggle";

type SectionKey =
  | "problem"
  | "constraints"
  | "decisions"
  | "metrics"
  | "next";

const SECTION_META: {
  key: SectionKey;
  anchor: string;
  shortLabel: string;
  title: string;
  index: string;
  icon: typeof Users;
}[] = [
  {
    key: "problem",
    anchor: "problem-persona",
    shortLabel: "Problem",
    title: "Problem & Persona",
    index: "01",
    icon: Users,
  },
  {
    key: "constraints",
    anchor: "constraints-tradeoffs",
    shortLabel: "Constraints",
    title: "Constraints & Trade-offs",
    index: "02",
    icon: GitBranch,
  },
  {
    key: "decisions",
    anchor: "hypotheses-decisions",
    shortLabel: "Decisions",
    title: "Hypotheses & Decisions",
    index: "03",
    icon: Lightbulb,
  },
  {
    key: "metrics",
    anchor: "metrics-outcomes",
    shortLabel: "Metrics",
    title: "Metrics & Outcomes",
    index: "04",
    icon: BarChart3,
  },
  {
    key: "next",
    anchor: "next-steps-post-mortem",
    shortLabel: "Next / Post-Mortem",
    title: "Next Steps / Post-Mortem",
    index: "05",
    icon: Compass,
  },
];

const SOURCE_BADGE: Record<
  MetricSourceType,
  { label: string; className: string }
> = {
  observed: {
    label: "Observed",
    className: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
  },
  simulated: {
    label: "Simulated / Sandbox",
    className: "border-[#e5a93b]/40 bg-[#e5a93b]/10 text-[#e5a93b]",
  },
  benchmark: {
    label: "Pending / Benchmark",
    className: "border-[#38bdf8]/35 bg-[#38bdf8]/10 text-[#38bdf8]",
  },
};

const SCOPE_BADGE: Record<string, string> = {
  "v1 Shipped": "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
  "v2 Deferred": "border-[#e5a93b]/35 bg-[#e5a93b]/10 text-[#e5a93b]",
  Constraint: "border-white/20 bg-white/[0.06] text-[#d4d4d8]",
};

function SectionBody({
  sectionKey,
  caseStudy,
}: {
  sectionKey: SectionKey;
  caseStudy: ProjectCaseStudy;
}) {
  if (sectionKey === "problem") {
    const p = caseStudy.problemAndPersona;
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-lg border border-white/10 bg-[#070a0f]/70 p-4 space-y-2">
          <p className="font-mono-index text-[10px] uppercase tracking-[0.06em] text-[#e5a93b]">
            Target User
          </p>
          <p className="text-sm leading-[1.65] text-[#d4d4d8]">
            {p.targetUser}
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#070a0f]/70 p-4 space-y-2">
          <p className="font-mono-index text-[10px] uppercase tracking-[0.06em] text-[#38bdf8]">
            Workflow Pain
          </p>
          <p className="text-sm leading-[1.65] text-[#d4d4d8]">
            {p.workflowPain}
          </p>
        </div>
        <div className="rounded-lg border border-rose-400/20 bg-rose-400/[0.04] p-4 space-y-2">
          <p className="font-mono-index text-[10px] uppercase tracking-[0.06em] text-rose-300">
            Cost of Inaction
          </p>
          <p className="text-sm leading-[1.65] text-[#d4d4d8]">
            {p.costOfInaction}
          </p>
        </div>
      </div>
    );
  }

  if (sectionKey === "constraints") {
    return (
      <div className="divide-y divide-white/[0.08] rounded-lg border border-white/10 bg-[#070a0f]/70">
        {caseStudy.constraintsAndTradeoffs.map((c, idx) => (
          <div
            key={idx}
            className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-5 items-start"
          >
            <div className="md:col-span-3">
              <span
                className={`inline-block font-mono-index text-[10px] uppercase tracking-[0.05em] px-2.5 py-0.5 rounded border ${
                  SCOPE_BADGE[c.scope] || SCOPE_BADGE.Constraint
                }`}
              >
                {c.scope}
              </span>
            </div>
            <div className="md:col-span-4 font-medium text-sm text-[#f4f3ee]">
              {c.item}
            </div>
            <div className="md:col-span-5 text-sm leading-[1.6] text-[#a1a1aa]">
              {c.rationale}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (sectionKey === "decisions") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {caseStudy.hypothesesAndDecisions.map((d, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-white/10 bg-[#070a0f]/70 p-4 sm:p-5 space-y-2"
          >
            <p className="font-mono-index text-[10px] uppercase tracking-[0.06em] text-[#e5a93b]">
              Bet {String(idx + 1).padStart(2, "0")}
            </p>
            <p className="font-display text-base font-medium text-[#f4f3ee]">
              {d.bet}
            </p>
            <p className="text-sm leading-[1.65] text-[#a1a1aa]">
              {d.rationale}
            </p>
          </div>
        ))}
      </div>
    );
  }

  if (sectionKey === "metrics") {
    return (
      <div className="space-y-3">
        <p className="text-xs text-[#a1a1aa]">
          Every metric is tagged by provenance — simulated sandbox figures are
          never presented as audited production revenue.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {caseStudy.metricsAndOutcomes.map((m, idx) => {
            const badge = SOURCE_BADGE[m.source];
            return (
              <div
                key={idx}
                className="rounded-lg border border-white/10 bg-[#070a0f]/75 p-4 flex flex-col gap-2"
              >
                <span
                  className={`self-start font-mono-index text-[10px] uppercase tracking-[0.04em] px-2 py-0.5 rounded border ${badge.className}`}
                >
                  {badge.label}
                </span>
                <p className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#f4f3ee] tabular-nums">
                  {m.value}
                </p>
                <p className="text-xs font-medium text-[#d4d4d8]">{m.label}</p>
                <p className="text-xs leading-[1.55] text-[#a1a1aa] mt-auto">
                  {m.note}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const n = caseStudy.nextStepsOrPostMortem;
  const isPostMortem = n.statusLabel.toLowerCase().includes("post-mortem");

  return (
    <div
      className={`rounded-lg border p-5 space-y-4 ${
        isPostMortem
          ? "border-[#e5a93b]/30 bg-[#e5a93b]/[0.05]"
          : "border-[#38bdf8]/30 bg-[#38bdf8]/[0.04]"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <span
          className={`font-mono-index text-[10px] uppercase tracking-[0.06em] px-2.5 py-0.5 rounded border ${
            isPostMortem
              ? "border-[#e5a93b]/40 bg-[#e5a93b]/10 text-[#e5a93b]"
              : "border-[#38bdf8]/40 bg-[#38bdf8]/10 text-[#38bdf8]"
          }`}
        >
          {n.statusLabel}
        </span>
      </div>
      <p className="text-sm sm:text-[15px] leading-[1.68] text-[#f4f3ee]">
        {n.summary}
      </p>
      <ul className="space-y-2.5 text-sm leading-[1.65] text-[#d4d4d8]/90 list-disc pl-5">
        {n.items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Full standardized PM case study breakdown with anchor links,
 * scannable tab view, and expandable accordion mode for detail pages.
 */
export function CaseStudyBreakdown({
  caseStudy,
  heading = "Product Management Case Study",
}: {
  caseStudy: ProjectCaseStudy;
  heading?: string;
}) {
  const [viewMode, setViewMode] = useState<"tabs" | "accordion">("tabs");
  const [activeTab, setActiveTab] = useState<SectionKey>("problem");
  const [openKeys, setOpenKeys] = useState<SectionKey[]>([
    "problem",
    "metrics",
  ]);

  const toggleAccordion = (key: SectionKey) => {
    setOpenKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const jumpToSection = (key: SectionKey) => {
    setActiveTab(key);
    setOpenKeys((prev) => (prev.includes(key) ? prev : [...prev, key]));
  };

  return (
    <section
      id="pm-case-study"
      aria-labelledby="pm-case-study-heading"
      className="mt-20 md:mt-24 pt-16 border-t border-white/10 space-y-8"
    >
      {/* Header + View Mode Switch */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-[#e5a93b] mb-2">
            Structured PM Brief
          </p>
          <h2
            id="pm-case-study-heading"
            className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-[#f4f3ee]"
          >
            {heading}
          </h2>
        </div>

        <div
          role="group"
          aria-label="Case study layout mode"
          className="inline-flex rounded-lg border border-white/15 bg-[#0d131d]/80 p-1 self-start md:self-auto"
        >
          <button
            type="button"
            onClick={() => setViewMode("tabs")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              viewMode === "tabs"
                ? "bg-[#f4f3ee] text-[#09090b]"
                : "text-[#a1a1aa] hover:text-[#f4f3ee]"
            }`}
          >
            Tabs
          </button>
          <button
            type="button"
            onClick={() => setViewMode("accordion")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              viewMode === "accordion"
                ? "bg-[#f4f3ee] text-[#09090b]"
                : "text-[#a1a1aa] hover:text-[#f4f3ee]"
            }`}
          >
            Expand All
          </button>
        </div>
      </div>

      {/* Scannable anchor links */}
      <nav
        aria-label="Case study section links"
        className="flex flex-wrap items-center gap-2 pb-4 border-b border-white/10"
      >
        {SECTION_META.map((sec) => (
          <a
            key={sec.key}
            href={`#${sec.anchor}`}
            onClick={() => jumpToSection(sec.key)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium transition-colors whitespace-nowrap ${
              viewMode === "tabs" && activeTab === sec.key
                ? "border-[#e5a93b]/60 bg-[#e5a93b]/15 text-[#f4f3ee]"
                : "border-white/10 bg-[#0d131d]/60 text-[#a1a1aa] hover:text-[#f4f3ee] hover:border-white/25"
            }`}
          >
            <span className="font-mono-index text-[10px] text-[#e5a93b]">
              {sec.index}
            </span>
            <span>{sec.shortLabel}</span>
          </a>
        ))}
      </nav>

      {viewMode === "tabs" ? (
        <div className="space-y-6">
          {/* Hidden anchor targets so deep links resolve smoothly */}
          <div className="sr-only">
            {SECTION_META.map((s) => (
              <span key={s.anchor} id={s.anchor} />
            ))}
          </div>

          {SECTION_META.filter((s) => s.key === activeTab).map((sec) => {
            const Icon = sec.icon;
            return (
              <motion.div
                key={sec.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-white/10 bg-[#0d131d]/75 p-5 sm:p-7 space-y-5"
              >
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <Icon
                      size={18}
                      aria-hidden="true"
                      className="text-[#e5a93b]"
                    />
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#f4f3ee]">
                      {sec.title}
                    </h3>
                  </div>
                  <a
                    href={`#${sec.anchor}`}
                    aria-label={`Copy link to ${sec.title}`}
                    className="text-[#a1a1aa] hover:text-[#e5a93b] transition-colors"
                  >
                    <Link2 size={15} aria-hidden="true" />
                  </a>
                </div>

                <SectionBody sectionKey={sec.key} caseStudy={caseStudy} />
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#0d131d]/75 overflow-hidden">
          {SECTION_META.map((sec) => {
            const isOpen = openKeys.includes(sec.key);
            const Icon = sec.icon;
            return (
              <div key={sec.key} id={sec.anchor}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleAccordion(sec.key)}
                  className="w-full px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-left hover:bg-white/[0.025] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono-index text-xs text-[#e5a93b]">
                      {sec.index}
                    </span>
                    <Icon
                      size={16}
                      aria-hidden="true"
                      className="text-[#38bdf8] shrink-0"
                    />
                    <span className="font-display text-lg sm:text-xl font-medium text-[#f4f3ee]">
                      {sec.title}
                    </span>
                  </div>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`text-[#a1a1aa] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#e5a93b]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-7 pb-6 pt-1">
                        <SectionBody
                          sectionKey={sec.key}
                          caseStudy={caseStudy}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

/**
 * Compact scannable PM snapshot accordion embedded inside project cards
 * on /projects so recruiters can peek at persona, trade-offs, metrics, and
 * post-mortem/roadmap without leaving the grid.
 */
export function CaseStudyCardAccordion({
  caseStudy,
  caseStudyPath,
  title,
  userFlow,
  architecture,
}: {
  caseStudy: ProjectCaseStudy;
  caseStudyPath: string;
  title?: string;
  userFlow?: FlowStepNode[];
  architecture?: FlowStepNode[];
}) {
  const [open, setOpen] = useState(false);
  const topMetric = caseStudy.metricsAndOutcomes[0];
  const metricBadge = topMetric ? SOURCE_BADGE[topMetric.source] : null;

  return (
    <div className="mt-5 pt-4 border-t border-white/[0.08]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#d4d4d8] hover:text-[#e5a93b] transition-colors"
        >
          <ChevronDown
            size={14}
            aria-hidden="true"
            className={`transition-transform duration-150 ${
              open ? "rotate-180 text-[#e5a93b]" : ""
            }`}
          />
          <span>{open ? "Hide PM brief" : "Quick PM brief"}</span>
        </button>

        {topMetric && metricBadge && (
          <span
            className={`font-mono-index text-[10px] px-2 py-0.5 rounded border ${metricBadge.className}`}
          >
            {topMetric.value} · {metricBadge.label}
          </span>
        )}
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3.5 rounded-lg border border-white/10 bg-[#070a0f]/75 p-4 space-y-3 text-xs leading-[1.6]">
              <div>
                <p className="font-mono-index text-[10px] uppercase text-[#e5a93b]">
                  Persona &amp; Pain
                </p>
                <p className="mt-0.5 text-[#d4d4d8]">
                  {caseStudy.problemAndPersona.workflowPain}
                </p>
              </div>
              <div>
                <p className="font-mono-index text-[10px] uppercase text-[#38bdf8]">
                  Key v1 Trade-off
                </p>
                <p className="mt-0.5 text-[#d4d4d8]">
                  {caseStudy.constraintsAndTradeoffs[0]?.item} —{" "}
                  {caseStudy.constraintsAndTradeoffs[0]?.rationale}
                </p>
              </div>
              <div>
                <p className="font-mono-index text-[10px] uppercase text-emerald-300">
                  {caseStudy.nextStepsOrPostMortem.statusLabel}
                </p>
                <p className="mt-0.5 text-[#a1a1aa]">
                  {caseStudy.nextStepsOrPostMortem.summary}
                </p>
              </div>
              {title && userFlow && architecture && (
                <div className="pt-2">
                  <FlowArchitectureToggle
                    title={title}
                    userFlow={userFlow}
                    architecture={architecture}
                    compact
                  />
                </div>
              )}
              <div className="pt-2 border-t border-white/[0.08] flex flex-wrap items-center gap-3 text-[11px]">
                <a
                  href={`${caseStudyPath}#problem-persona`}
                  className="text-[#a1a1aa] hover:text-[#f4f3ee]"
                >
                  #problem
                </a>
                <a
                  href={`${caseStudyPath}#constraints-tradeoffs`}
                  className="text-[#a1a1aa] hover:text-[#f4f3ee]"
                >
                  #tradeoffs
                </a>
                <a
                  href={`${caseStudyPath}#hypotheses-decisions`}
                  className="text-[#a1a1aa] hover:text-[#f4f3ee]"
                >
                  #decisions
                </a>
                <a
                  href={`${caseStudyPath}#metrics-outcomes`}
                  className="text-[#a1a1aa] hover:text-[#f4f3ee]"
                >
                  #metrics
                </a>
                <a
                  href={`${caseStudyPath}#next-steps-post-mortem`}
                  className="text-[#a1a1aa] hover:text-[#f4f3ee]"
                >
                  #next
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
