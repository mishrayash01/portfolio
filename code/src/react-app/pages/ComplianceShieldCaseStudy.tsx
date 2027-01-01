import { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Database,
  FileSpreadsheet,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  WifiOff,
} from "lucide-react";
import Navigation from "@/react-app/components/Navigation";
import PageMeta from "@/react-app/components/PageMeta";
import ComplianceShieldVideo from "@/react-app/components/ComplianceShieldVideo";
import FlowArchitectureToggle from "@/react-app/components/FlowArchitectureToggle";
import SampleDataDemoModal, {
  InteractiveGstDemo,
} from "@/react-app/components/SampleDataDemoModal";
import { CaseStudyBreakdown } from "@/react-app/components/CaseStudySections";
import {
  COMPLIANCE_SHIELD_URL,
  STATUS_META,
  type GstMatchStatus,
} from "@/data/complianceShieldSample";
import { projects } from "@/data/portfolio";

const WORKFLOW_STEPS = [
  {
    index: "01",
    label: "Upload & Sync",
    title: "Reconcile books with GSTR-2B",
    description:
      "Upload Purchase Register (.xlsx, .csv, .pdf, .docx) alongside the portal GSTR-2B Statement (.json, .xlsx, .csv). Schema validation filters non-invoice sheets and summary rows automatically before matching GSTINs, invoice numbers, and tax slabs.",
    accent: "text-[#e5a93b]",
    icon: FileSpreadsheet,
  },
  {
    index: "02",
    label: "Mismatch Detection",
    title: "Every status flagged clearly",
    description:
      "Deterministic classification assigns each invoice into one of five unambiguous audit states — surfacing exact rate gaps, taxable value differences, unfiled supplier invoices, and unbooked portal credits at a glance.",
    accent: "text-[#38bdf8]",
    icon: ShieldAlert,
  },
  {
    index: "03",
    label: "ITC Resolution",
    title: "Protect every eligible credit",
    description:
      "Invoices flow directly into GSTR-3B action buckets (Eligible ITC, ITC At Risk, Unbooked Portal ITC) with one-click WhatsApp vendor reminders and audit-ready .xlsx / .csv exports.",
    accent: "text-emerald-300",
    icon: MessageSquare,
  },
];

const STATUS_LIST: { status: GstMatchStatus; action: string }[] = [
  { status: "MATCHED", action: "Claim in GSTR-3B" },
  { status: "TAX_RATE_MISMATCH", action: "Verify tax slab" },
  { status: "AMOUNT_MISMATCH", action: "Reconcile invoice" },
  { status: "MISSING_IN_GSTR2B", action: "Nudge vendor" },
  { status: "MISSING_IN_BOOKS", action: "Record entry" },
];

const complianceShieldProject = projects.find(
  (p) => p.slug === "compliance-shield"
)!;

type ReachabilityState = "checking" | "online" | "fallback";

export default function ComplianceShieldCaseStudy() {
  const [modalOpen, setModalOpen] = useState(false);
  const [reachability, setReachability] =
    useState<ReachabilityState>("checking");
  const [manualFallbackPreview, setManualFallbackPreview] = useState(false);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      controller.abort();
      if (active) setReachability("fallback");
    }, 4500);

    fetch(COMPLIANCE_SHIELD_URL, {
      mode: "no-cors",
      signal: controller.signal,
    })
      .then(() => {
        window.clearTimeout(timer);
        if (active) setReachability("online");
      })
      .catch(() => {
        window.clearTimeout(timer);
        if (active) setReachability("fallback");
      });

    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const showFallbackNotice =
    reachability === "fallback" || manualFallbackPreview;

  return (
    <div className="relative min-h-screen bg-[#070a0f] text-[#f4f3ee] overflow-x-hidden">
      <PageMeta
        title="Compliance Shield — B2B GST Reconciliation Case Study | Yash Mishra"
        description="Explore Compliance Shield: automated Purchase Register vs. GSTR-2B reconciliation, Section 16(2)(aa) ITC risk flags, product walkthrough video, and interactive sample GST demo."
      />

      {/* Ambient midnight slate lighting matching portfolio theme */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_-10%,rgba(14,35,58,0.85),rgba(7,10,15,0.95)_62%,#070a0f_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_35%,#000_20%,transparent_100%)]" />
        <div className="absolute -top-28 -right-24 w-[32rem] h-[32rem] rounded-full bg-[#e5a93b]/[0.09] blur-[130px]" />
        <div className="absolute top-[38%] -left-28 w-[34rem] h-[34rem] rounded-full bg-[#38bdf8]/[0.09] blur-[140px]" />
      </div>

      <Navigation />

      <main className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 pt-28 md:pt-36 pb-24 md:pb-32">
        {/* Back link */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#a1a1aa] hover:text-[#f4f3ee] transition-colors mb-8"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        {/* Case Study Hero */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="pb-12 md:pb-14 border-b border-white/10"
        >
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#e5a93b]/45 bg-[#e5a93b]/10 font-mono-index text-[11px] uppercase tracking-[0.06em] text-[#e5a93b]">
              <Sparkles size={12} aria-hidden="true" />
              Featured B2B Case Study
            </span>
            <span className="font-mono-index text-xs text-[#a1a1aa]">
              FY 2025–26 · GST Reconciliation &amp; ITC Protection
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.05] text-[#f4f3ee] max-w-[18ch]">
            Compliance Shield
          </h1>

          <p className="mt-5 font-display text-xl sm:text-2xl font-medium tracking-[-0.015em] text-[#d4d4d8] max-w-[44ch]">
            GST mismatches silently drain your ITC. Match your Purchase Register
            against GSTR-2B before filing GSTR-3B.
          </p>

          <p className="mt-4 text-sm sm:text-base leading-[1.7] text-[#a1a1aa] max-w-[66ch]">
            Built for Indian SMEs and finance teams to catch unfiled supplier
            invoices, tax-slab gaps, and taxable-value mismatches before Section
            16(2)(aa) holds and Section 16(4) deadlines — turning manual Excel
            VLOOKUP marathons into an audit-ready reconciliation and WhatsApp
            follow-up workflow.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={COMPLIANCE_SHIELD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 text-sm font-semibold text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors whitespace-nowrap"
            >
              <span>Open Live App</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-medium text-[#f4f3ee] border border-[#e5a93b]/50 bg-[#e5a93b]/10 hover:bg-[#e5a93b] hover:text-[#09090b] transition-colors whitespace-nowrap"
            >
              <Database size={15} aria-hidden="true" />
              <span>Load Sample GST Data</span>
            </button>

            <a
              href="#interactive-demo"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#a1a1aa] hover:text-[#f4f3ee] transition-colors border-b border-white/20 hover:border-[#f4f3ee] pb-0.5 whitespace-nowrap"
            >
              <span>Jump to preview</span>
            </a>
          </div>

          {/* Quiet metadata row */}
          <dl className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div>
              <dt className="text-xs text-[#a1a1aa]">Live App</dt>
              <dd className="mt-1 font-mono-index text-[#f4f3ee]">
                <a
                  href={COMPLIANCE_SHIELD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#e5a93b] transition-colors"
                >
                  complianceshield.cloud.run
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#a1a1aa]">Stack</dt>
              <dd className="mt-1 text-[#f4f3ee]">
                Next.js, TypeScript, Firebase, Schema Engine
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#a1a1aa]">Supported Inputs</dt>
              <dd className="mt-1 text-[#f4f3ee]">
                .xlsx, .csv, .pdf, .docx &amp; GSTR-2B .json
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#a1a1aa]">Outputs</dt>
              <dd className="mt-1 text-[#f4f3ee]">
                .xlsx / .csv exports &amp; WhatsApp nudges
              </dd>
            </div>
          </dl>
        </motion.header>

        {/* Video Walkthrough Showcase */}
        <section
          aria-labelledby="walkthrough-heading"
          className="mt-16 md:mt-20 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#a1a1aa] mb-2">
                Product Walkthrough
              </p>
              <h2
                id="walkthrough-heading"
                className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-[#f4f3ee]"
              >
                How Compliance Shield works
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setManualFallbackPreview((prev) => !prev)}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto text-xs font-medium text-[#a1a1aa] hover:text-[#e5a93b] transition-colors border border-white/10 hover:border-[#e5a93b]/40 rounded-md px-3 py-1.5 bg-[#0d121b]/70 whitespace-nowrap"
            >
              <WifiOff size={13} aria-hidden="true" />
              <span>
                {manualFallbackPreview
                  ? "Hide fallback banner"
                  : "Preview offline fallback"}
              </span>
            </button>
          </div>

          <ComplianceShieldVideo />

          <FlowArchitectureToggle
            title="Compliance Shield"
            userFlow={complianceShieldProject.userFlow}
            architecture={complianceShieldProject.architecture}
          />
        </section>

        {/* 3-Step Workflow */}
        <section
          aria-labelledby="workflow-heading"
          className="mt-20 md:mt-24 pt-16 border-t border-white/10"
        >
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#a1a1aa] mb-2">
              Workflow
            </p>
            <h2
              id="workflow-heading"
              className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-[#f4f3ee]"
            >
              Three steps from raw exports to protected ITC
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WORKFLOW_STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: i * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-xl border border-white/10 bg-[#0d131d]/75 p-6 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono-index text-xs uppercase tracking-[0.06em] ${step.accent}`}
                    >
                      Step {step.index} · {step.label}
                    </span>
                    <Icon
                      size={18}
                      aria-hidden="true"
                      className={step.accent}
                    />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#f4f3ee]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-[1.68] text-[#a1a1aa]">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Discrepancy Status Reference Matrix */}
          <div className="mt-10 overflow-x-auto rounded-xl border border-white/10 bg-[#0d131d]/65">
            <table className="w-full min-w-[600px] text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-[11px] font-mono-index uppercase tracking-[0.05em] text-[#a1a1aa]">
                  <th className="py-3.5 px-5 font-medium">Status Category</th>
                  <th className="py-3.5 px-4 font-medium">What Was Detected</th>
                  <th className="py-3.5 px-4 font-medium">Variance Tag</th>
                  <th className="py-3.5 px-5 font-medium text-right">
                    Next Step
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07] text-sm">
                {STATUS_LIST.map(({ status, action }) => {
                  const meta = STATUS_META[status];
                  return (
                    <tr key={status}>
                      <td className="py-3.5 px-5">
                        <span
                          className={`inline-block font-mono-index text-[11px] px-2 py-0.5 rounded border ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[#d4d4d8]">
                        {meta.description}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`font-mono-index text-xs ${meta.textClass}`}>
                          {meta.shortTag}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-right text-[#f4f3ee] whitespace-nowrap">
                        {action}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Interactive Sample Data Reconciliation Section (doubles as clear offline fallback) */}
        <section
          id="interactive-demo"
          aria-labelledby="interactive-demo-heading"
          className="mt-20 md:mt-24 pt-16 border-t border-white/10 space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#e5a93b] mb-2">
                Interactive Reconciliation Preview
              </p>
              <h2
                id="interactive-demo-heading"
                className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-[#f4f3ee]"
              >
                Explore the engine with one-click sample GST data
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#a1a1aa] leading-[1.65]">
                No Excel or CSV files required. Load realistic Indian supplier
                invoices to inspect Section 16(2)(aa) flags, ITC at Risk math,
                CSV export, and mock WhatsApp vendor nudges right here.
              </p>
            </div>

            {reachability === "online" && !manualFallbackPreview && (
              <span className="inline-flex items-center gap-1.5 font-mono-index text-[11px] text-emerald-300 border border-emerald-400/30 bg-emerald-400/10 rounded-full px-3 py-1 whitespace-nowrap shrink-0">
                <ShieldCheck size={12} aria-hidden="true" />
                Live app reachable
              </span>
            )}
          </div>

          <InteractiveGstDemo
            autoLoad={showFallbackNotice}
            showFallbackBanner={showFallbackNotice}
            fallbackReason={
              manualFallbackPreview
                ? "Fallback state preview enabled. If complianceshield.cloud.run is slow, blocked, or offline for a visitor, this interactive reconciliation preview stays immediately usable alongside the direct external link."
                : "The external Compliance Shield app appears slow, blocked, or unreachable from this browser. Explore the full sample GST reconciliation below or open the live app directly."
            }
          />
        </section>

        {/* Standardized 5-section PM Case Study Breakdown (tabs, accordions, anchor links) */}
        <CaseStudyBreakdown
          caseStudy={complianceShieldProject.caseStudy}
          heading="Compliance Shield — Product Management Brief"
        />

        {/* Closing Action Band */}
        <div className="mt-20 md:mt-24 pt-10 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-xl font-semibold text-[#f4f3ee]">
              Ready to run real GSTR-2B files?
            </p>
            <p className="mt-1 text-sm text-[#a1a1aa]">
              Launch Compliance Shield directly or browse the rest of the
              portfolio.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={COMPLIANCE_SHIELD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors whitespace-nowrap"
            >
              <span>complianceshield.cloud.run</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <Link
              to="/artifacts/compliance-shield-v2-prd"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#38bdf8] hover:text-[#e5a93b] transition-colors border-b border-[#38bdf8]/35 hover:border-[#e5a93b] pb-0.5 whitespace-nowrap"
            >
              <span>Read v2 PRD</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              to="/artifacts/rice-prioritization-teardown"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#e5a93b] hover:text-[#f4f3ee] transition-colors border-b border-[#e5a93b]/35 hover:border-[#f4f3ee] pb-0.5 whitespace-nowrap"
            >
              <span>RICE Matrix</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f4f3ee] hover:text-[#e5a93b] transition-colors border-b border-white/25 hover:border-[#e5a93b] pb-0.5 whitespace-nowrap"
            >
              <span>All projects</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>

      <SampleDataDemoModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        autoLoad={true}
        showFallbackBanner={showFallbackNotice}
      />
    </div>
  );
}
