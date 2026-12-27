import { Link } from "react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navigation from "@/react-app/components/Navigation";
import PageMeta from "@/react-app/components/PageMeta";

export default function NotFoundPage() {
  return (
    <div className="relative min-h-screen bg-[#070a0f] text-[#f4f3ee] overflow-x-hidden flex flex-col">
      <PageMeta
        title="Page Not Found (404) | Yash Mishra"
        description="The page you requested could not be found. Return to Yash Mishra's portfolio homepage, projects, journey, or contact page."
        noIndex
      />

      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_0%,rgba(14,35,58,0.75),rgba(7,10,15,0.96)_60%,#070a0f_100%)]" />
        <div className="absolute -top-28 right-[12%] w-[28rem] h-[28rem] rounded-full bg-[#e5a93b]/[0.1] blur-[120px]" />
        <div className="absolute -bottom-28 left-[10%] w-[30rem] h-[30rem] rounded-full bg-[#38bdf8]/[0.1] blur-[120px]" />
      </div>

      <Navigation />

      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-6 md:px-10 pt-36 pb-24 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono-index text-sm text-[#e5a93b] mb-4">Error 404</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[#f4f3ee]">
            This page doesn&apos;t exist.
          </h1>
          <p className="mt-5 text-base md:text-lg leading-[1.68] text-[#a1a1aa] max-w-[48ch]">
            The link may be outdated or the address may have a typo. Here are the main sections of the site.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors duration-150 whitespace-nowrap"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#f4f3ee] hover:text-[#38bdf8] transition-colors border-b border-white/25 hover:border-[#38bdf8] whitespace-nowrap"
            >
              <span>View Projects</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              to="/experience"
              className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#a1a1aa] hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
            >
              <span>Journey</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#a1a1aa] hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
            >
              <span>Contact</span>
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
