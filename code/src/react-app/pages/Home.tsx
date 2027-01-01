import { useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Database, FileSpreadsheet, FileText, Sparkles } from "lucide-react";
import Navigation from "@/react-app/components/Navigation";
import Hero from "@/react-app/components/Hero";
import About from "@/react-app/components/About";
import FAQ from "@/react-app/components/FAQ";
import PageMeta from "@/react-app/components/PageMeta";
import ComplianceShieldVideo from "@/react-app/components/ComplianceShieldVideo";
import SquadXVideo from "@/react-app/components/SquadXVideo";
import FlowArchitectureToggle from "@/react-app/components/FlowArchitectureToggle";
import SampleDataDemoModal from "@/react-app/components/SampleDataDemoModal";
import HowIWorkStrip from "@/react-app/components/HowIWorkStrip";
import { projects } from "@/data/portfolio";
import { SITE_CONSTANTS } from "@/data/siteConstants";
import { artifacts } from "@/data/artifacts";

const featuredWorks = projects.map((project, idx) => ({
  ...project,
  index: String(idx + 1).padStart(2, "0"),
}));

export default function HomePage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const leadWork = featuredWorks[0];
  const otherWorks = featuredWorks.slice(1);

  return (
    <div className="relative w-full min-h-screen bg-[#09090b] text-[#f4f3ee] overflow-x-hidden">
      <PageMeta
        title="Yash Mishra — Builder & Engineer"
        description="Portfolio of Yash Mishra — turning messy B2B workflows into shipped 0→1 products: Compliance Shield, Squad X, GroVize post-mortem, PRDs, and RICE matrix."
      />
      <Navigation />

      <main>
        <Hero />
        <About />

        {/* Selected Works — Compliance Shield #1 spotlight + clean hairline editorial index */}
        <section
          id="selected-work"
          aria-labelledby="selected-work-heading"
          className="w-full bg-[#101013] border-y border-white/10 py-24 md:py-32"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 md:mb-16">
              <div>
                <p className="text-sm font-medium text-[#a1a1aa] mb-3">
                  Selected Work
                </p>
                <h2
                  id="selected-work-heading"
                  className="font-display text-3xl md:text-5xl font-semibold tracking-[-0.025em] text-[#f4f3ee] leading-[1.1]"
                >
                  Shipped &amp; in progress
                </h2>
              </div>

              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#f4f3ee] hover:text-[#e5a93b] transition-colors duration-150 border-b border-white/25 hover:border-[#e5a93b] pb-1 w-fit whitespace-nowrap shrink-0"
              >
                <span>All projects &amp; skills</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            {/* #1 Featured Case Study: Compliance Shield */}
            {leadWork && (
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="mb-10 rounded-2xl border border-[#e5a93b]/40 bg-[#0d121b]/85 p-6 sm:p-8 lg:p-10 shadow-[0_0_48px_-18px_rgba(229,169,59,0.28)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono-index text-xs text-[#e5a93b]">
                        {leadWork.index}
                      </span>
                      {leadWork.badge && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#e5a93b]/45 bg-[#e5a93b]/10 font-mono-index text-[10px] uppercase tracking-[0.06em] text-[#e5a93b]">
                          <Sparkles size={11} aria-hidden="true" />
                          {leadWork.badge}
                        </span>
                      )}
                    </div>

                    <div>
                      <a
                        href={leadWork.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2.5 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#f4f3ee] hover:text-[#e5a93b] transition-colors"
                      >
                        <span>{leadWork.title}</span>
                        <ArrowUpRight
                          size={24}
                          aria-hidden="true"
                          className="text-[#a1a1aa] group-hover:text-[#e5a93b] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                      <p className="mt-2 text-xs sm:text-sm text-[#a1a1aa]">
                        {leadWork.category}
                      </p>
                    </div>

                    <p className="text-sm sm:text-[15px] leading-[1.7] text-[#d4d4d8]/90 max-w-[54ch]">
                      {leadWork.summary}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-3.5">
                      <a
                        href={leadWork.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 text-sm font-semibold text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors whitespace-nowrap"
                      >
                        <span>Open Live Site</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>

                      {leadWork.caseStudyPath && (
                        <Link
                          to={leadWork.caseStudyPath}
                          className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-sm font-medium text-[#f4f3ee] border border-white/20 hover:border-[#38bdf8] hover:text-[#38bdf8] transition-colors whitespace-nowrap"
                        >
                          <span>Read Case Study</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      )}

                      <button
                        type="button"
                        onClick={() => setDemoModalOpen(true)}
                        className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-xs font-medium text-[#e5a93b] border border-[#e5a93b]/40 bg-[#e5a93b]/[0.08] hover:bg-[#e5a93b] hover:text-[#09090b] transition-colors whitespace-nowrap"
                      >
                        <Database size={13} aria-hidden="true" />
                        <span>Load Sample GST Data</span>
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-3">
                    <ComplianceShieldVideo compact autoPlay />
                    <div className="flex items-center justify-between gap-3 text-xs text-[#a1a1aa]">
                      <span>
                        Walkthrough: Purchase Register vs. GSTR-2B reconciliation
                      </span>
                      <a
                        href={leadWork.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-index text-[11px] text-[#38bdf8] hover:text-[#f4f3ee] transition-colors shrink-0"
                      >
                        complianceshield.cloud.run
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <FlowArchitectureToggle
                    title={leadWork.title}
                    userFlow={leadWork.userFlow}
                    architecture={leadWork.architecture}
                    compact
                  />
                </div>
              </motion.article>
            )}

            <div className="divide-y divide-white/10 border-y border-white/10">
              {otherWorks.map((work, i) => {
                const isSquadX = work.slug === "squad-x";

                if (isSquadX) {
                  return (
                    <motion.article
                      key={work.title}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.45,
                        delay: i * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 py-8 md:py-10 items-center"
                    >
                      <div className="lg:col-span-6 space-y-3">
                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          <span className="font-mono-index text-[#38bdf8]">
                            {work.index}
                          </span>
                          <span className="text-[#a1a1aa]">{work.category}</span>
                        </div>
                        <a
                          href={work.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 font-display text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[#f4f3ee] hover:text-[#e5a93b] transition-colors"
                        >
                          <span>{work.title}</span>
                          <ArrowUpRight
                            size={19}
                            aria-hidden="true"
                            className="text-[#a1a1aa] group-hover:text-[#e5a93b] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </a>
                        <p className="text-sm md:text-[15px] leading-[1.65] text-[#d4d4d8]/85 max-w-[50ch]">
                          {work.summary}
                        </p>
                        <div className="pt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                          <a
                            href={work.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-[#f4f3ee] hover:text-[#e5a93b] transition-colors"
                          >
                            <span>Open Live Site</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                          <Link
                            to={work.caseStudyPath}
                            className="inline-flex items-center gap-1.5 font-medium text-[#38bdf8] hover:text-[#f4f3ee] transition-colors"
                          >
                            <span>Read Case Study</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>

                      <div className="lg:col-span-6">
                        <SquadXVideo compact autoPlay />
                      </div>

                      <div className="lg:col-span-12">
                        <FlowArchitectureToggle
                          title={work.title}
                          userFlow={work.userFlow}
                          architecture={work.architecture}
                          compact
                        />
                      </div>
                    </motion.article>
                  );
                }

                return (
                  <motion.div
                    key={work.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.45,
                      delay: i * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 items-start md:items-center transition-colors duration-150 hover:bg-white/[0.02]"
                  >
                    <div className="md:col-span-1 font-mono-index text-sm text-[#a1a1aa] group-hover:text-[#e5a93b] transition-colors">
                      {work.index}
                    </div>

                    <div className="md:col-span-4">
                      <a
                        href={work.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-display text-xl md:text-2xl font-medium tracking-[-0.015em] text-[#f4f3ee] hover:text-[#e5a93b] transition-colors"
                      >
                        {work.title}
                      </a>
                      <p className="mt-1.5 text-xs md:text-sm text-[#a1a1aa]">
                        {work.category}
                      </p>
                    </div>

                    <p className="md:col-span-5 text-sm md:text-[15px] leading-[1.65] text-[#d4d4d8]/85 max-w-[54ch]">
                      {work.summary}
                    </p>

                    <div className="md:col-span-2 flex flex-wrap items-center md:justify-end gap-3 text-xs">
                      <Link
                        to={work.caseStudyPath}
                        className="font-medium text-[#38bdf8] hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
                      >
                        Case Study
                      </Link>
                      <a
                        href={work.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live ${work.title}`}
                        className="inline-flex items-center text-[#a1a1aa] hover:text-[#f4f3ee] transition-colors"
                      >
                        <ArrowUpRight
                          size={17}
                          aria-hidden="true"
                          className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <SampleDataDemoModal
          isOpen={demoModalOpen}
          onClose={() => setDemoModalOpen(false)}
          autoLoad={false}
        />

        {/* PM Artifacts — working PRDs, teardowns, and prioritization matrices */}
        <section
          id="pm-artifacts"
          aria-labelledby="pm-artifacts-heading"
          className="w-full bg-[#09090b] border-b border-white/10 py-20 md:py-24"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-sm font-medium text-[#e5a93b] mb-2.5">
                  PM Artifacts
                </p>
                <h2
                  id="pm-artifacts-heading"
                  className="font-display text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-[#f4f3ee] leading-[1.12]"
                >
                  Specs, teardowns &amp; prioritization
                </h2>
              </div>

              <Link
                to="/artifacts"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#f4f3ee] hover:text-[#e5a93b] transition-colors duration-150 border-b border-white/25 hover:border-[#e5a93b] pb-1 w-fit whitespace-nowrap shrink-0"
              >
                <span>Open Artifacts Library</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {artifacts.map((artifact) => {
                const isPrd = artifact.type === "PRD";
                const Icon = isPrd ? FileText : FileSpreadsheet;
                return (
                  <Link
                    key={artifact.slug}
                    to={`/artifacts/${artifact.slug}`}
                    className={`group flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-colors ${
                      isPrd
                        ? "border-[#e5a93b]/30 bg-[#0d121b]/75 hover:border-[#e5a93b]/65"
                        : "border-[#38bdf8]/25 bg-[#0d121b]/75 hover:border-[#38bdf8]/60"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span
                          className={`font-mono-index text-[10px] uppercase tracking-[0.06em] px-2.5 py-0.5 rounded border ${
                            isPrd
                              ? "border-[#e5a93b]/40 bg-[#e5a93b]/10 text-[#e5a93b]"
                              : "border-[#38bdf8]/40 bg-[#38bdf8]/10 text-[#38bdf8]"
                          }`}
                        >
                          {artifact.index} · {artifact.type}
                        </span>
                        <Icon
                          size={16}
                          aria-hidden="true"
                          className={isPrd ? "text-[#e5a93b]" : "text-[#38bdf8]"}
                        />
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#f4f3ee] group-hover:text-[#e5a93b] transition-colors">
                        {artifact.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-[1.65] text-[#a1a1aa]">
                        {artifact.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4 text-xs font-mono-index text-[#a1a1aa]">
                      <span>
                        {artifact.version} · {artifact.readingTime} · Print-ready
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#f4f3ee] group-hover:text-[#e5a93b] font-sans font-medium whitespace-nowrap">
                        Read
                        <ArrowRight size={13} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* How I Work — Discovery → PRD → Prototype → Measure & Iterate */}
        <div className="w-full bg-[#09090b] py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <HowIWorkStrip />
          </div>
        </div>

        <FAQ />
      </main>

      {/* Quiet editorial contact footer */}
      <footer className="w-full bg-[#09090b] border-t border-white/10 pt-20 pb-12">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-16 border-b border-white/10">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#a1a1aa] mb-3">
                Get in touch
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-[-0.025em] text-[#f4f3ee] leading-[1.08]">
                Have something in mind? Let&apos;s talk.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 shrink-0">
              <a
                href={`mailto:${SITE_CONSTANTS.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors duration-150 whitespace-nowrap"
              >
                <span>Email Yash</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#f4f3ee] hover:text-[#e5a93b] transition-colors border-b border-white/25 hover:border-[#e5a93b] whitespace-nowrap"
              >
                <span>Contact page</span>
              </Link>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#a1a1aa]">
            <p>© {new Date().getFullYear()} {SITE_CONSTANTS.name}</p>
            <div className="flex items-center gap-6">
              <a
                href={SITE_CONSTANTS.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
              >
                GitHub
              </a>
              <a
                href={SITE_CONSTANTS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${SITE_CONSTANTS.email}`}
                className="hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
              >
                Email
              </a>
              <Link
                to="/privacy"
                className="hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
              >
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}