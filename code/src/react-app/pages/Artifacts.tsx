import { Link } from "react-router";
import { motion } from "framer-motion";
import { ArrowRight, FileSpreadsheet, FileText, Printer } from "lucide-react";
import Navigation from "@/react-app/components/Navigation";
import PageMeta from "@/react-app/components/PageMeta";
import { artifacts } from "@/data/artifacts";

export default function ArtifactsPage() {
  return (
    <div className="relative min-h-screen bg-[#070a0f] text-[#f4f3ee] overflow-x-hidden">
      <PageMeta
        title="PM Artifacts — PRDs, Teardowns & RICE Matrix | Yash Mishra"
        description="Structured Product Management deliverables by Yash Mishra: Compliance Shield v2 PRD, competitive workflow teardown, and transparent RICE prioritization matrix with print-to-PDF support."
      />

      {/* Ambient midnight slate backdrop matching portfolio */}
      <div
        aria-hidden="true"
        className="print:hidden fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_-10%,rgba(14,35,58,0.85),rgba(7,10,15,0.95)_62%,#070a0f_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_35%,#000_20%,transparent_100%)]" />
        <div className="absolute -top-28 -right-24 w-[32rem] h-[32rem] rounded-full bg-[#e5a93b]/[0.08] blur-[130px]" />
        <div className="absolute top-[42%] -left-28 w-[34rem] h-[34rem] rounded-full bg-[#38bdf8]/[0.08] blur-[140px]" />
      </div>

      <Navigation />

      <main className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 pt-28 md:pt-36 pb-24 md:pb-32">
        <header className="pb-12 md:pb-14 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono-index text-xs uppercase tracking-[0.08em] text-[#e5a93b]">
              Working Documents
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="text-xs text-[#a1a1aa]">
              Print-to-PDF &amp; Markdown ready
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[#f4f3ee] max-w-[18ch]">
            PM Artifacts
          </h1>

          <p className="mt-5 text-sm sm:text-base leading-[1.72] text-[#a1a1aa] max-w-[62ch]">
            Concrete Product Management deliverables written the way I actually
            spec and prioritize software — complete with explicit non-goals, edge
            cases, transparent scoring formulas, copy-link anchors, and clean
            print-to-PDF formatting for easy sharing in hiring loops.
          </p>
        </header>

        {/* Deliverables grid */}
        <section
          aria-labelledby="artifacts-list-heading"
          className="mt-14 md:mt-16"
        >
          <h2 id="artifacts-list-heading" className="sr-only">
            Available Product Management Artifacts
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {artifacts.map((artifact, i) => {
              const Icon =
                artifact.type === "PRD" ? FileText : FileSpreadsheet;
              const isPrd = artifact.type === "PRD";

              return (
                <motion.article
                  key={artifact.slug}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`flex flex-col rounded-2xl border p-7 sm:p-8 transition-colors ${
                    isPrd
                      ? "border-[#e5a93b]/40 bg-[#0d121b]/85 hover:border-[#e5a93b]/70"
                      : "border-[#38bdf8]/35 bg-[#0d121b]/80 hover:border-[#38bdf8]/65"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono-index text-xs ${
                          isPrd ? "text-[#e5a93b]" : "text-[#38bdf8]"
                        }`}
                      >
                        {artifact.index}
                      </span>
                      <span
                        className={`font-mono-index text-[10px] uppercase tracking-[0.06em] px-2.5 py-0.5 rounded border ${
                          isPrd
                            ? "border-[#e5a93b]/40 bg-[#e5a93b]/10 text-[#e5a93b]"
                            : "border-[#38bdf8]/40 bg-[#38bdf8]/10 text-[#38bdf8]"
                        }`}
                      >
                        {artifact.type}
                      </span>
                    </div>
                    <Icon
                      size={18}
                      aria-hidden="true"
                      className={isPrd ? "text-[#e5a93b]" : "text-[#38bdf8]"}
                    />
                  </div>

                  <h3 className="font-display text-2xl sm:text-[26px] font-semibold tracking-[-0.02em] text-[#f4f3ee] leading-[1.2]">
                    <Link
                      to={`/artifacts/${artifact.slug}`}
                      className="hover:text-[#e5a93b] transition-colors"
                    >
                      {artifact.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm font-medium text-[#d4d4d8]">
                    {artifact.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-[1.68] text-[#a1a1aa] flex-1">
                    {artifact.summary}
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/10 space-y-4">
                    <dl className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#a1a1aa] font-mono-index">
                      <div>
                        <dt className="sr-only">Version</dt>
                        <dd>{artifact.version}</dd>
                      </div>
                      <span aria-hidden="true" className="text-white/20">
                        ·
                      </span>
                      <div>
                        <dt className="sr-only">Status</dt>
                        <dd>{artifact.status}</dd>
                      </div>
                      <span aria-hidden="true" className="text-white/20">
                        ·
                      </span>
                      <div>
                        <dt className="sr-only">Reading time</dt>
                        <dd>{artifact.readingTime}</dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <Link
                        to={`/artifacts/${artifact.slug}`}
                        className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 text-sm font-semibold text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors whitespace-nowrap"
                      >
                        <span>Read Deliverable</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>

                      <span className="inline-flex items-center gap-1.5 text-xs text-[#a1a1aa]">
                        <Printer size={13} aria-hidden="true" />
                        <span>{artifact.toc.length} sections · Print-ready</span>
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Quiet note on transparency & how to use */}
        <section className="mt-16 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <p className="font-mono-index text-[11px] uppercase tracking-[0.06em] text-[#e5a93b] mb-2">
              Evidence Standard
            </p>
            <p className="text-[#a1a1aa] leading-[1.68]">
              Targets, pilot goals, and planning baselines are labeled explicitly
              so they are never mistaken for audited historical production
              revenue.
            </p>
          </div>
          <div>
            <p className="font-mono-index text-[11px] uppercase tracking-[0.06em] text-[#38bdf8] mb-2">
              Save as PDF
            </p>
            <p className="text-[#a1a1aa] leading-[1.68]">
              Open any artifact and click <strong className="text-[#f4f3ee]">Print / Save PDF</strong>.
              A dedicated print stylesheet renders high-contrast black-on-white
              pages with clean table breaks.
            </p>
          </div>
          <div>
            <p className="font-mono-index text-[11px] uppercase tracking-[0.06em] text-emerald-300 mb-2">
              Copyable Markdown
            </p>
            <p className="text-[#a1a1aa] leading-[1.68]">
              Switch to <strong className="text-[#f4f3ee]">Markdown</strong> view
              inside any deliverable to inspect or copy the raw text straight
              into Notion, Docs, or Confluence.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
