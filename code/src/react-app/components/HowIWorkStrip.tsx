import { Link } from "react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { pmWorkflow, type PmWorkflowStage } from "@/data/portfolio";

const ACCENT_MAP: Record<
  PmWorkflowStage["accent"],
  { text: string; border: string; badge: string }
> = {
  amber: {
    text: "text-[#e5a93b]",
    border: "border-t-[#e5a93b]/70",
    badge: "border-[#e5a93b]/35 bg-[#e5a93b]/10 text-[#e5a93b]",
  },
  cyan: {
    text: "text-[#38bdf8]",
    border: "border-t-[#38bdf8]/70",
    badge: "border-[#38bdf8]/35 bg-[#38bdf8]/10 text-[#38bdf8]",
  },
  emerald: {
    text: "text-emerald-300",
    border: "border-t-emerald-400/70",
    badge: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
  },
  rose: {
    text: "text-rose-300",
    border: "border-t-rose-400/70",
    badge: "border-rose-400/35 bg-rose-400/10 text-rose-300",
  },
};

interface HowIWorkStripProps {
  heading?: string;
  subheading?: string;
  showCtaLink?: boolean;
}

export default function HowIWorkStrip({
  heading = "Discovery → PRD → Prototype → Measure & Iterate",
  subheading = "Every stage is backed by shipped software, structured artifacts, or honest post-mortem notes — no generic tool lists.",
  showCtaLink = true,
}: HowIWorkStripProps) {
  return (
    <section
      id="how-i-work"
      aria-labelledby="how-i-work-heading"
      className="w-full"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#e5a93b] mb-3">How I Work</p>
          <h2
            id="how-i-work-heading"
            className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-[#f4f3ee] leading-[1.15]"
          >
            {heading}
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] leading-[1.68] text-[#a1a1aa] max-w-[60ch]">
            {subheading}
          </p>
        </div>

        {showCtaLink && (
          <Link
            to="/artifacts"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#f4f3ee] hover:text-[#e5a93b] transition-colors duration-150 border-b border-white/25 hover:border-[#e5a93b] pb-1 w-fit whitespace-nowrap shrink-0"
          >
            <span>Inspect PM Artifacts</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        )}
      </div>

      {/* Connected 4-stage horizontal workflow strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 items-stretch">
        {pmWorkflow.map((step, idx) => {
          const style = ACCENT_MAP[step.accent];
          return (
            <motion.article
              key={step.stage}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`flex flex-col rounded-xl border border-white/10 border-t-2 ${style.border} bg-[#0d121b]/80 p-5 sm:p-6`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className={`font-mono-index text-xs ${style.text}`}>
                  {step.index}
                </span>
                {idx < pmWorkflow.length - 1 && (
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="hidden lg:block text-white/25"
                  />
                )}
              </div>

              <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-[#f4f3ee]">
                {step.stage}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#d4d4d8]">
                {step.tagline}
              </p>

              <p className="mt-3 text-xs sm:text-[13px] leading-[1.65] text-[#a1a1aa]">
                {step.description}
              </p>

              <ul className="mt-4 pt-3.5 border-t border-white/[0.08] space-y-1.5 text-xs text-[#d4d4d8]/90 flex-1">
                {step.practices.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className={`${style.text} shrink-0`} aria-hidden="true">
                      ·
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-3.5 border-t border-white/10 flex flex-col gap-1.5">
                <span className="font-mono-index text-[10px] uppercase tracking-[0.06em] text-[#a1a1aa]">
                  Project proof
                </span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium">
                  <Link
                    to={step.proofPath}
                    className={`${style.text} hover:text-[#f4f3ee] transition-colors inline-flex items-center gap-1`}
                  >
                    <span>{step.proofLabel}</span>
                    <ArrowRight size={11} aria-hidden="true" />
                  </Link>
                  {step.secondaryProofLabel && step.secondaryProofPath && (
                    <Link
                      to={step.secondaryProofPath}
                      className="text-[#a1a1aa] hover:text-[#f4f3ee] transition-colors underline decoration-white/20 underline-offset-4"
                    >
                      {step.secondaryProofLabel}
                    </Link>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
