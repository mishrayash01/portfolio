import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  FileText,
  Printer,
  XCircle,
} from "lucide-react";
import Navigation from "@/react-app/components/Navigation";
import PageMeta from "@/react-app/components/PageMeta";
import NotFoundPage from "@/react-app/pages/NotFound";
import {
  ArtifactSectionHeading,
  RiceMatrixTable,
} from "@/react-app/components/ArtifactBlocks";
import {
  artifacts,
  complianceShieldPrd,
  getArtifactBySlug,
  riceTeardown,
} from "@/data/artifacts";

export default function ArtifactDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const artifact = slug ? getArtifactBySlug(slug) : undefined;
  const [activeId, setActiveId] = useState<string>("");
  const [viewMode, setViewMode] = useState<"formatted" | "markdown">(
    "formatted"
  );
  const [copiedMd, setCopiedMd] = useState(false);

  useEffect(() => {
    setViewMode("formatted");
    if (!artifact) return;
    setActiveId(artifact.toc[0]?.id ?? "");

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 }
    );

    artifact.toc.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [artifact]);

  // Honor initial #hash anchor after route load
  useEffect(() => {
    if (!artifact || viewMode !== "formatted") return;
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const target = document.getElementById(hash);
    if (target) {
      window.setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 80);
    }
  }, [artifact, viewMode]);

  if (!artifact) {
    return <NotFoundPage />;
  }

  const otherArtifact = artifacts.find((a) => a.slug !== artifact.slug);

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(artifact.markdownSource);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = artifact.markdownSource;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedMd(true);
    window.setTimeout(() => setCopiedMd(false), 2000);
  };

  const handlePrint = () => {
    if (viewMode === "markdown") {
      setViewMode("formatted");
      window.setTimeout(() => window.print(), 80);
      return;
    }
    window.print();
  };

  const meta =
    artifact.slug === "compliance-shield-v2-prd"
      ? complianceShieldPrd.meta
      : riceTeardown.meta;

  return (
    <div className="relative min-h-screen bg-[#070a0f] text-[#f4f3ee] overflow-x-hidden artifact-print-root">
      <PageMeta
        title={`${artifact.title} | PM Artifacts — Yash Mishra`}
        description={artifact.summary}
      />

      {/* Ambient backdrop (hidden in print) */}
      <div
        aria-hidden="true"
        className="print:hidden fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_-10%,rgba(14,35,58,0.82),rgba(7,10,15,0.96)_62%,#070a0f_100%)]" />
        <div className="absolute -top-24 right-0 w-[28rem] h-[28rem] rounded-full bg-[#e5a93b]/[0.07] blur-[130px]" />
      </div>

      <Navigation />

      <main className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 pt-28 md:pt-36 pb-24 md:pb-32 print:pt-0 print:pb-0 print:px-0 print:max-w-none">
        {/* Top breadcrumb & action controls */}
        <div className="print:hidden flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            to="/artifacts"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#a1a1aa] hover:text-[#f4f3ee] transition-colors"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to PM Artifacts</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="tablist"
              aria-label="Document display mode"
              className="inline-flex rounded border border-white/15 bg-[#0d121b] p-0.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "formatted"}
                onClick={() => setViewMode("formatted")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-sm transition-colors ${
                  viewMode === "formatted"
                    ? "bg-[#f4f3ee] text-[#09090b]"
                    : "text-[#a1a1aa] hover:text-[#f4f3ee]"
                }`}
              >
                <FileText size={12} aria-hidden="true" />
                <span>Formatted</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "markdown"}
                onClick={() => setViewMode("markdown")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-sm transition-colors ${
                  viewMode === "markdown"
                    ? "bg-[#f4f3ee] text-[#09090b]"
                    : "text-[#a1a1aa] hover:text-[#f4f3ee]"
                }`}
              >
                <Code2 size={12} aria-hidden="true" />
                <span>Markdown</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded border border-white/15 bg-[#0d121b] text-xs font-medium text-[#d4d4d8] hover:border-[#38bdf8] hover:text-[#38bdf8] transition-colors whitespace-nowrap"
            >
              {copiedMd ? (
                <>
                  <Check size={13} aria-hidden="true" className="text-emerald-400" />
                  <span className="text-emerald-300">Markdown copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} aria-hidden="true" />
                  <span>Copy MD</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 min-h-[34px] px-3.5 py-1.5 rounded bg-[#e5a93b] text-[#09090b] text-xs font-semibold hover:bg-[#f4f3ee] transition-colors whitespace-nowrap"
            >
              <Printer size={13} aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* Print-only clean header line */}
        <div className="hidden print:flex items-center justify-between text-[10px] uppercase tracking-wider border-b border-neutral-300 pb-2 mb-5 text-neutral-600">
          <span>Yash Mishra · PM Artifact · {artifact.type}</span>
          <span>
            {meta.version} · {meta.lastUpdated}
          </span>
        </div>

        {/* Document Header */}
        <header className="pb-10 border-b border-white/10 print:border-neutral-300 print:pb-6">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono-index text-xs uppercase tracking-[0.06em] px-2.5 py-0.5 rounded border border-[#e5a93b]/40 bg-[#e5a93b]/10 text-[#e5a93b] print:border-neutral-400 print:bg-transparent print:text-neutral-800">
              {artifact.type}
            </span>
            <span className="font-mono-index text-xs text-[#a1a1aa]">
              {artifact.version} · {artifact.status} · {artifact.readingTime}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#f4f3ee] max-w-[24ch]">
            {artifact.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#d4d4d8] leading-[1.6] max-w-[65ch]">
            {artifact.subtitle}
          </p>

          <dl className="mt-8 pt-6 border-t border-white/10 print:border-neutral-300 grid grid-cols-2 sm:grid-cols-4 gap-5 text-xs">
            <div>
              <dt className="font-mono-index uppercase tracking-[0.05em] text-[#a1a1aa]">
                Owner
              </dt>
              <dd className="mt-1 text-[#f4f3ee] font-medium">{meta.owner}</dd>
            </div>
            <div>
              <dt className="font-mono-index uppercase tracking-[0.05em] text-[#a1a1aa]">
                Target Window
              </dt>
              <dd className="mt-1 text-[#f4f3ee] font-medium">
                {meta.targetWindow}
              </dd>
            </div>
            <div>
              <dt className="font-mono-index uppercase tracking-[0.05em] text-[#a1a1aa]">
                Last Updated
              </dt>
              <dd className="mt-1 text-[#f4f3ee] font-medium">
                {meta.lastUpdated}
              </dd>
            </div>
            <div>
              <dt className="font-mono-index uppercase tracking-[0.05em] text-[#a1a1aa]">
                Related Product
              </dt>
              <dd className="mt-1">
                <Link
                  to={meta.relatedCaseStudyPath}
                  className="text-[#38bdf8] hover:text-[#e5a93b] transition-colors font-medium print:text-neutral-900"
                >
                  {meta.relatedCaseStudyLabel}
                </Link>
              </dd>
            </div>
          </dl>
        </header>

        {viewMode === "markdown" ? (
          <section aria-label="Raw Markdown source" className="mt-10">
            <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#0d121b] p-6 text-xs sm:text-[13px] leading-[1.7] font-mono text-[#d4d4d8] whitespace-pre-wrap">
              {artifact.markdownSource}
            </pre>
          </section>
        ) : (
          <div className="mt-10 lg:grid lg:grid-cols-12 lg:gap-12 items-start">
            {/* Sticky Table of Contents rail (desktop) */}
            <aside className="print:hidden hidden lg:block lg:col-span-3 sticky top-28">
              <p className="font-mono-index text-[11px] uppercase tracking-[0.08em] text-[#a1a1aa] mb-4">
                Contents
              </p>
              <nav aria-label="Table of contents" className="space-y-1">
                {artifact.toc.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setActiveId(item.id)}
                      className={`flex items-baseline gap-2.5 py-1.5 pl-3 border-l text-xs transition-colors ${
                        isActive
                          ? "border-[#e5a93b] text-[#f4f3ee] font-medium"
                          : "border-white/10 text-[#a1a1aa] hover:text-[#f4f3ee] hover:border-white/30"
                      }`}
                    >
                      <span className="font-mono-index text-[10px] opacity-75">
                        {item.shortIndex}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </nav>
            </aside>

            {/* Mobile horizontal TOC jump strip */}
            <nav
              aria-label="Jump to section"
              className="print:hidden lg:hidden mb-8 pb-4 border-b border-white/10 overflow-x-auto"
            >
              <div className="flex items-center gap-2 min-w-max">
                {artifact.toc.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`px-3 py-1.5 rounded border text-xs whitespace-nowrap transition-colors ${
                      activeId === item.id
                        ? "border-[#e5a93b] bg-[#e5a93b]/10 text-[#e5a93b]"
                        : "border-white/10 bg-[#0d121b] text-[#a1a1aa]"
                    }`}
                  >
                    <span className="font-mono-index text-[10px] mr-1.5">
                      {item.shortIndex}
                    </span>
                    {item.label}
                  </a>
                ))}
              </div>
            </nav>

            {/* Main Structured Deliverable Body */}
            <article className="lg:col-span-9 print:col-span-12 space-y-14 print:space-y-9">
              {artifact.slug === "compliance-shield-v2-prd" ? (
                <PrdBody />
              ) : (
                <RiceTeardownBody />
              )}
            </article>
          </div>
        )}

        {/* Footer switch to next artifact */}
        {otherArtifact && (
          <div className="print:hidden mt-20 pt-10 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono-index text-[11px] uppercase tracking-[0.06em] text-[#a1a1aa] mb-1">
                Next Deliverable
              </p>
              <p className="font-display text-xl font-semibold text-[#f4f3ee]">
                {otherArtifact.title}
              </p>
            </div>
            <Link
              to={`/artifacts/${otherArtifact.slug}`}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Read {otherArtifact.type}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}

function PrdBody() {
  const prd = complianceShieldPrd;

  return (
    <>
      <section aria-labelledby="executive-summary" className="break-inside-avoid">
        <ArtifactSectionHeading
          id="executive-summary"
          index="01"
          title="Executive Summary"
        />
        <div className="space-y-4 text-sm sm:text-[15px] leading-[1.78] text-[#d4d4d8]">
          {prd.executiveSummary.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="problem-statement" className="break-inside-avoid">
        <ArtifactSectionHeading
          id="problem-statement"
          index="02"
          title="Problem Statement"
        />
        <p className="text-sm sm:text-[15px] leading-[1.75] text-[#f4f3ee] mb-6">
          {prd.problemStatement.summary}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Target Persona", text: prd.problemStatement.persona },
            { label: "Workflow Pain", text: prd.problemStatement.workflowPain },
            {
              label: "Cost of Inaction",
              text: prd.problemStatement.costOfInaction,
            },
          ].map((box) => (
            <div
              key={box.label}
              className="rounded-xl border border-white/10 bg-[#0d121b]/75 p-5 artifact-card"
            >
              <p className="font-mono-index text-[10px] uppercase tracking-[0.06em] text-[#e5a93b] mb-2">
                {box.label}
              </p>
              <p className="text-xs sm:text-[13px] leading-[1.68] text-[#d4d4d8]">
                {box.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="goals-non-goals" className="break-inside-avoid">
        <ArtifactSectionHeading
          id="goals-non-goals"
          index="03"
          title="Goals & Non-Goals"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/[0.04] p-6 artifact-card">
            <h3 className="flex items-center gap-2 font-display text-base font-semibold text-emerald-300 mb-4">
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>In Scope — v2 Goals</span>
            </h3>
            <ul className="space-y-3 text-xs sm:text-[13px] leading-[1.65] text-[#d4d4d8]">
              {prd.goals.map((goal) => (
                <li key={goal} className="flex gap-2.5">
                  <span className="text-emerald-400 shrink-0">•</span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-rose-400/25 bg-rose-400/[0.04] p-6 artifact-card">
            <h3 className="flex items-center gap-2 font-display text-base font-semibold text-rose-300 mb-4">
              <XCircle size={16} aria-hidden="true" />
              <span>Explicit Non-Goals (Out of Scope)</span>
            </h3>
            <ul className="space-y-3 text-xs sm:text-[13px] leading-[1.65] text-[#d4d4d8]">
              {prd.nonGoals.map((ng) => (
                <li key={ng} className="flex gap-2.5">
                  <span className="text-rose-400 shrink-0">•</span>
                  <span>{ng}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="user-stories">
        <ArtifactSectionHeading
          id="user-stories"
          index="04"
          title="User Stories & Acceptance Criteria"
        />
        <div className="space-y-4">
          {prd.userStories.map((story) => (
            <div
              key={story.id}
              className="rounded-xl border border-white/10 bg-[#0d121b]/75 p-5 sm:p-6 break-inside-avoid artifact-card"
            >
              <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                <span className="font-mono-index text-xs text-[#e5a93b]">
                  {story.id}
                </span>
                <span
                  className={`font-mono-index text-[10px] uppercase px-2 py-0.5 rounded border ${
                    story.priority === "P0"
                      ? "border-[#e5a93b]/45 bg-[#e5a93b]/10 text-[#e5a93b]"
                      : story.priority === "P1"
                      ? "border-[#38bdf8]/40 bg-[#38bdf8]/10 text-[#38bdf8]"
                      : "border-white/20 bg-white/5 text-[#a1a1aa]"
                  }`}
                >
                  {story.priority}
                </span>
                <span className="text-xs font-medium text-[#a1a1aa]">
                  {story.persona}
                </span>
              </div>
              <p className="font-display text-base sm:text-[17px] text-[#f4f3ee] leading-[1.45] mb-3.5">
                {story.story}
              </p>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#d4d4d8] leading-[1.6]">
                {story.acceptanceCriteria.map((ac) => (
                  <li key={ac} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-2 h-2 rounded-[2px] border border-white/35 shrink-0"
                    />
                    <span>{ac}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="functional-scope" className="break-inside-avoid">
        <ArtifactSectionHeading
          id="functional-scope"
          index="05"
          title="Functional Scope"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {prd.functionalScope.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/10 bg-[#0d121b]/75 p-5 artifact-card"
            >
              <p className="font-mono-index text-[10px] uppercase tracking-[0.06em] text-[#38bdf8] mb-1.5">
                {item.tag}
              </p>
              <h3 className="font-display text-base font-semibold text-[#f4f3ee] mb-2">
                {item.title}
              </h3>
              <p className="text-xs sm:text-[13px] leading-[1.65] text-[#a1a1aa]">
                {item.details}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="edge-cases">
        <ArtifactSectionHeading
          id="edge-cases"
          index="06"
          title="Edge Cases & Failure Modes"
        />
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#0d121b]/75 artifact-card">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[11px] font-mono-index uppercase tracking-[0.05em] text-[#a1a1aa]">
                <th className="py-3 px-4 font-medium">Scenario</th>
                <th className="py-3 px-3 font-medium">Risk</th>
                <th className="py-3 px-4 font-medium">System Behavior</th>
                <th className="py-3 px-4 font-medium">Fallback</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07] text-xs sm:text-[13px]">
              {prd.edgeCases.map((ec) => (
                <tr key={ec.scenario} className="align-top break-inside-avoid">
                  <td className="py-3.5 px-4 text-[#f4f3ee] font-medium">
                    {ec.scenario}
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 font-mono-index text-[10px] uppercase px-2 py-0.5 rounded border ${
                        ec.risk === "High"
                          ? "border-rose-400/40 bg-rose-400/10 text-rose-300"
                          : ec.risk === "Medium"
                          ? "border-[#e5a93b]/40 bg-[#e5a93b]/10 text-[#e5a93b]"
                          : "border-white/20 bg-white/5 text-[#a1a1aa]"
                      }`}
                    >
                      {ec.risk === "High" && (
                        <AlertTriangle size={10} aria-hidden="true" />
                      )}
                      {ec.risk}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-[#d4d4d8] leading-[1.6]">
                    {ec.systemBehavior}
                  </td>
                  <td className="py-3.5 px-4 text-[#a1a1aa] leading-[1.6]">
                    {ec.fallback}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="success-metrics">
        <ArtifactSectionHeading
          id="success-metrics"
          index="07"
          title="Success Metrics & Guardrails"
        />
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#0d121b]/75 artifact-card">
          <table className="w-full min-w-[660px] text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[11px] font-mono-index uppercase tracking-[0.05em] text-[#a1a1aa]">
                <th className="py-3 px-4 font-medium">Type</th>
                <th className="py-3 px-4 font-medium">Metric</th>
                <th className="py-3 px-4 font-medium">Target / Threshold</th>
                <th className="py-3 px-4 font-medium">Measurement Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07] text-xs sm:text-[13px]">
              {prd.successMetrics.map((m) => (
                <tr key={m.metric} className="align-top break-inside-avoid">
                  <td className="py-3.5 px-4 whitespace-nowrap font-mono-index text-[10px] uppercase text-[#e5a93b]">
                    {m.category}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-[#f4f3ee]">
                    {m.metric}
                  </td>
                  <td className="py-3.5 px-4 text-[#d4d4d8]">{m.target}</td>
                  <td className="py-3.5 px-4 text-[#a1a1aa] leading-[1.6]">
                    {m.measurement}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="rollout-plan">
        <ArtifactSectionHeading
          id="rollout-plan"
          index="08"
          title="Phased Rollout Plan"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {prd.rolloutPlan.map((phase) => (
            <div
              key={phase.phase}
              className="rounded-xl border border-white/10 bg-[#0d121b]/75 p-5 flex flex-col gap-3 break-inside-avoid artifact-card"
            >
              <span className="font-mono-index text-[10px] uppercase tracking-[0.06em] text-[#38bdf8]">
                {phase.window}
              </span>
              <h3 className="font-display text-base font-semibold text-[#f4f3ee]">
                {phase.phase}
              </h3>
              <p className="text-xs text-[#a1a1aa]">
                <strong className="text-[#d4d4d8]">Audience:</strong>{" "}
                {phase.audience}
              </p>
              <ul className="space-y-1.5 text-xs leading-[1.6] text-[#d4d4d8] flex-1">
                {phase.goals.map((g) => (
                  <li key={g} className="flex gap-2">
                    <span className="text-[#e5a93b] shrink-0">•</span>
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-3 border-t border-white/10 text-xs text-emerald-300/90 leading-[1.55]">
                <strong>Exit gate:</strong> {phase.exitCriteria}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="open-questions" className="break-inside-avoid">
        <ArtifactSectionHeading
          id="open-questions"
          index="09"
          title="Open Questions & Dependencies"
        />
        <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#0d121b]/75 artifact-card">
          {prd.openQuestions.map((oq) => (
            <div
              key={oq.question}
              className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
            >
              <p className="text-sm font-medium text-[#f4f3ee] max-w-[54ch]">
                {oq.question}
              </p>
              <div className="text-xs font-mono-index text-[#a1a1aa] sm:text-right shrink-0">
                <p>{oq.owner}</p>
                <p className="text-[#e5a93b] mt-0.5">{oq.decisionNeededBy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function RiceTeardownBody() {
  const data = riceTeardown;

  return (
    <>
      <section aria-labelledby="teardown-context" className="break-inside-avoid">
        <ArtifactSectionHeading
          id="teardown-context"
          index="01"
          title="Teardown Context"
        />
        <div className="space-y-4 text-sm sm:text-[15px] leading-[1.78] text-[#d4d4d8]">
          {data.teardownContext.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="strengths-gaps">
        <ArtifactSectionHeading
          id="strengths-gaps"
          index="02"
          title="Strengths & Friction Found"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.strengthsAndGaps.map((entry) => {
            const isGood = entry.kind === "What Works Well";
            return (
              <div
                key={entry.area}
                className={`rounded-xl border p-5 break-inside-avoid artifact-card ${
                  isGood
                    ? "border-emerald-400/25 bg-emerald-400/[0.04]"
                    : "border-[#e5a93b]/25 bg-[#e5a93b]/[0.04]"
                }`}
              >
                <p
                  className={`font-mono-index text-[10px] uppercase tracking-[0.06em] mb-1.5 ${
                    isGood ? "text-emerald-300" : "text-[#e5a93b]"
                  }`}
                >
                  {entry.kind}
                </p>
                <h3 className="font-display text-base font-semibold text-[#f4f3ee] mb-2">
                  {entry.area}
                </h3>
                <p className="text-xs sm:text-[13px] leading-[1.65] text-[#d4d4d8]">
                  {entry.finding}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="competitive-matrix">
        <ArtifactSectionHeading
          id="competitive-matrix"
          index="03"
          title="Workflow Comparison"
        />
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#0d121b]/75 artifact-card">
          <table className="w-full min-w-[700px] text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[11px] font-mono-index uppercase tracking-[0.05em] text-[#a1a1aa]">
                <th className="py-3.5 px-4 font-medium">Dimension</th>
                <th className="py-3.5 px-3 font-medium">Manual Excel</th>
                <th className="py-3.5 px-3 font-medium">ERP Plugin</th>
                <th className="py-3.5 px-3 font-medium">Enterprise GSP</th>
                <th className="py-3.5 px-4 font-medium text-[#e5a93b]">
                  Compliance Shield
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07] text-xs sm:text-[13px]">
              {data.competitiveMatrix.map((row) => (
                <tr key={row.dimension} className="align-top break-inside-avoid">
                  <td className="py-3.5 px-4 font-medium text-[#f4f3ee]">
                    {row.dimension}
                  </td>
                  <td className="py-3.5 px-3 text-[#a1a1aa]">
                    {row.manualExcel}
                  </td>
                  <td className="py-3.5 px-3 text-[#a1a1aa]">
                    {row.legacyErpPlugin}
                  </td>
                  <td className="py-3.5 px-3 text-[#a1a1aa]">
                    {row.enterpriseGsp}
                  </td>
                  <td className="py-3.5 px-4 text-[#f4f3ee] font-medium bg-[#e5a93b]/[0.05]">
                    {row.complianceShield}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="scoring-rubric" className="break-inside-avoid">
        <ArtifactSectionHeading
          id="scoring-rubric"
          index="04"
          title="RICE Scoring Rubric"
        />
        <div className="rounded-xl border border-[#38bdf8]/35 bg-[#38bdf8]/[0.06] px-5 py-4 mb-5 artifact-card">
          <p className="font-mono-index text-sm sm:text-base font-semibold text-[#f4f3ee]">
            {data.scoringFormula}
          </p>
          <p className="mt-1.5 text-xs leading-[1.6] text-[#d4d4d8]">
            {data.scoringNote}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.criteria.map((c) => (
            <div
              key={c.factor}
              className="rounded-xl border border-white/10 bg-[#0d121b]/75 p-5 artifact-card"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="font-display text-base font-semibold text-[#f4f3ee]">
                  {c.factor}
                </h3>
                <span className="font-mono-index text-[10px] text-[#e5a93b] text-right">
                  {c.scale}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#d4d4d8] leading-[1.6] mb-2">
                {c.definition}
              </p>
              <p className="text-xs text-[#a1a1aa] leading-[1.55]">
                {c.rationale}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="rice-matrix">
        <ArtifactSectionHeading
          id="rice-matrix"
          index="05"
          title="Prioritized Backlog Matrix"
        />
        <RiceMatrixTable items={data.riceItems} />
      </section>

      <section aria-labelledby="sequencing-takeaways" className="break-inside-avoid">
        <ArtifactSectionHeading
          id="sequencing-takeaways"
          index="06"
          title="Sequencing Takeaways"
        />
        <ul className="space-y-3 rounded-xl border border-white/10 bg-[#0d121b]/75 p-6 text-sm leading-[1.68] text-[#d4d4d8] artifact-card">
          {data.sequencingTakeaways.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="text-[#e5a93b] shrink-0">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
