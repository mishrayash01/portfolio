import { Link, useLocation } from "react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Mail } from "lucide-react";
import Navigation from "@/react-app/components/Navigation";
import PageMeta from "@/react-app/components/PageMeta";
import { personalInfo } from "@/data/portfolio";

interface ThankYouState {
  name?: string;
  email?: string;
  message?: string;
}

export default function ThankYouPage() {
  const location = useLocation();
  const state = (location.state as ThankYouState | null) ?? null;

  const subject = encodeURIComponent(
    state?.name ? `Message from ${state.name}` : "Portfolio inquiry"
  );
  const body = encodeURIComponent(
    state?.message
      ? `${state.message}\n\n— ${state.name || "Visitor"}${state.email ? ` (${state.email})` : ""}`
      : ""
  );
  const mailtoHref = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

  return (
    <div className="relative min-h-screen bg-[#070a0f] text-[#f4f3ee] overflow-x-hidden flex flex-col">
      <PageMeta
        title="Message Ready — Thank You | Yash Mishra"
        description="Thank you for reaching out to Yash Mishra. Your message draft is ready to send directly via email."
        noIndex
      />

      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_0%,rgba(14,35,58,0.8),rgba(7,10,15,0.96)_60%,#070a0f_100%)]" />
        <div className="absolute -top-24 left-[12%] w-[30rem] h-[30rem] rounded-full bg-[#38bdf8]/[0.1] blur-[125px]" />
        <div className="absolute -bottom-28 right-[12%] w-[30rem] h-[30rem] rounded-full bg-[#e5a93b]/[0.11] blur-[125px]" />
      </div>

      <Navigation />

      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-6 md:px-10 pt-36 pb-24 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-2.5 text-sm font-medium text-[#e5a93b] mb-5">
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>Thank you</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#f4f3ee]">
            {state?.name ? `Thanks for reaching out, ${state.name}.` : "Thanks for reaching out."}
          </h1>

          <p className="mt-5 text-base md:text-lg leading-[1.68] text-[#a1a1aa] max-w-[54ch]">
            Because this portfolio runs without a server database, your message isn&apos;t stored here — click below to send your pre-filled email directly to <span className="text-[#f4f3ee]">{personalInfo.email}</span>.
          </p>

          {state?.message && (
            <div className="mt-8 rounded-xl border border-white/10 bg-[#0d131d]/75 p-6 space-y-2">
              <p className="text-xs font-medium text-[#a1a1aa]">Your draft message</p>
              <p className="text-sm sm:text-[15px] leading-[1.65] text-[#d4d4d8] whitespace-pre-wrap">
                {state.message}
              </p>
            </div>
          )}

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors duration-150 whitespace-nowrap"
            >
              <Mail size={16} aria-hidden="true" />
              <span>Send via email app</span>
            </a>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#f4f3ee] hover:text-[#38bdf8] transition-colors border-b border-white/25 hover:border-[#38bdf8] whitespace-nowrap"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#a1a1aa] hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
            >
              <span>Browse Projects</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
