import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Database, Sparkles } from "lucide-react";
import Navigation from "@/react-app/components/Navigation";
import PageMeta from "@/react-app/components/PageMeta";
import ComplianceShieldVideo from "@/react-app/components/ComplianceShieldVideo";
import SquadXVideo from "@/react-app/components/SquadXVideo";
import { CaseStudyCardAccordion } from "@/react-app/components/CaseStudySections";
import SampleDataDemoModal from "@/react-app/components/SampleDataDemoModal";
import HowIWorkStrip from "@/react-app/components/HowIWorkStrip";
import { projects, type ProjectEntry } from "@/data/portfolio";

const BACKGROUND_VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4";

function getUrl(url: string) {
  if (url.startsWith("https://")) return url;
  if (url.startsWith("http://")) return url.replace("http://", "https://");
  return `https://${url}`;
}

function ProjectCard({
  project,
  index,
  featured = false,
  onOpenSampleDemo,
}: {
  project: ProjectEntry;
  index: number;
  featured?: boolean;
  onOpenSampleDemo?: () => void;
}) {
  const projectUrl = getUrl(project.url);
  const idx = String(index + 1).padStart(2, "0");
  const isComplianceShield = project.slug === "compliance-shield";
  const isSquadX = project.slug === "squad-x";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -4 }}
      className={`group flex flex-col h-full rounded-xl border backdrop-blur-md p-6 sm:p-8 transition-all duration-200 ${
        featured
          ? "md:col-span-2 lg:col-span-2 bg-[#10141e]/85 border-[#e5a93b]/45 hover:border-[#e5a93b]/80 shadow-[0_0_40px_-14px_rgba(229,169,59,0.28)]"
          : "bg-[#0d121b]/75 border-white/10 hover:border-[#38bdf8]/45 hover:bg-[#101724]/85 hover:shadow-[0_0_28px_-14px_rgba(56,189,248,0.28)]"
      }`}
    >
      {/* Quiet unboxed metadata header */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs mb-5">
        <div className="flex flex-wrap items-center gap-2.5 text-[#a1a1aa]">
          <span
            className={`font-mono-index ${
              featured ? "text-[#e5a93b]" : "text-[#38bdf8]"
            }`}
          >
            {idx}
          </span>
          {project.badge && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-[#e5a93b]/45 bg-[#e5a93b]/10 font-mono-index text-[10px] uppercase tracking-[0.06em] text-[#e5a93b]">
              <Sparkles size={10} aria-hidden="true" />
              {project.badge}
            </span>
          )}
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
        </div>

        {project.highlight && (
          <span className="font-mono-index text-[#f4f3ee]/85">
            {project.highlight}
          </span>
        )}
      </div>

      <div
        className={`flex-1 ${
          featured
            ? "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
            : "flex flex-col"
        }`}
      >
        <div className={featured ? "lg:col-span-6 space-y-4" : ""}>
          <div>
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 group/title"
            >
              <h2
                className={`font-display font-semibold tracking-[-0.02em] leading-[1.15] text-[#f4f3ee] group-hover/title:text-[#e5a93b] transition-colors ${
                  featured ? "text-3xl sm:text-4xl" : "text-2xl"
                }`}
              >
                {project.title}
              </h2>
              <ArrowUpRight
                size={featured ? 22 : 17}
                aria-hidden="true"
                className="text-[#a1a1aa] group-hover/title:text-[#e5a93b] transition-transform duration-150 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 shrink-0"
              />
            </a>
            <p className="mt-2.5 text-xs sm:text-sm text-[#a1a1aa] leading-[1.55]">
              {project.stack}
            </p>
          </div>

          <div
            className={`space-y-3 text-sm sm:text-[15px] leading-[1.68] text-[#d4d4d8]/85 ${
              featured ? "" : "mt-5 flex-1"
            }`}
          >
            {project.description.map((desc, i) => (
              <p key={i}>{desc}</p>
            ))}
          </div>

          {!featured && isSquadX && (
            <div className="mt-5">
              <SquadXVideo compact autoPlay />
            </div>
          )}

          <CaseStudyCardAccordion
            caseStudy={project.caseStudy}
            caseStudyPath={project.caseStudyPath}
            title={project.title}
            userFlow={project.userFlow}
            architecture={project.architecture}
          />
        </div>

        {featured && isComplianceShield && (
          <div className="lg:col-span-6">
            <ComplianceShieldVideo compact autoPlay />
          </div>
        )}
      </div>

      <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-150 ${
              featured
                ? "text-[#f4f3ee] hover:text-[#e5a93b]"
                : "text-[#f4f3ee] hover:text-[#38bdf8]"
            }`}
          >
            <span>Visit live site</span>
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {project.caseStudyPath && (
            <Link
              to={project.caseStudyPath}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#38bdf8] hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
            >
              <span>Read Case Study</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}

          {isComplianceShield && onOpenSampleDemo && (
            <button
              type="button"
              onClick={onOpenSampleDemo}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#e5a93b] border border-[#e5a93b]/40 bg-[#e5a93b]/10 hover:bg-[#e5a93b] hover:text-[#09090b] transition-colors whitespace-nowrap"
            >
              <Database size={13} aria-hidden="true" />
              <span>Load Sample GST Data</span>
            </button>
          )}
        </div>

        <span className="text-xs text-[#a1a1aa] truncate max-w-[200px] sm:max-w-[260px]">
          {projectUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </span>
      </div>
    </motion.article>
  );
}


export default function ProjectsPage() {
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  useEffect(() => {
    const video = bgVideoRef.current;
    if (!video) return;

    let cancelled = false;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.defaultMuted = true;
    video.muted = true;

    const tryPlay = () => {
      if (cancelled || !video.paused) return;
      video.play().catch(() => {});
    };

    tryPlay();
    const onVisibility = () => {
      if (document.visibilityState === "visible") tryPlay();
    };

    video.addEventListener("loadedmetadata", tryPlay);
    video.addEventListener("canplay", tryPlay);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pageshow", tryPlay);

    return () => {
      cancelled = true;
      video.removeEventListener("loadedmetadata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pageshow", tryPlay);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#070a0f] text-[#f4f3ee] overflow-x-hidden">
      <PageMeta
        title="Projects — Compliance Shield, Squad X & GroVize | Yash Mishra"
        description="Explore shipped projects by Yash Mishra including Compliance Shield (GST reconciliation & ITC protection), Squad X, and the GroVize ecosystem."
      />
      {/* Preserved background video animation with measured contrast scrims */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <video
          ref={bgVideoRef}
          src={BACKGROUND_VIDEO_URL}
          poster="/og-preview.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          controls={false}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070a0f]/75 via-[#070a0f]/70 to-[#070a0f]/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(56,189,248,0.1),transparent_70%)]" />
      </div>

      <Navigation />

      <main className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 pt-32 md:pt-40 pb-24 md:pb-32">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl pb-14 md:pb-16 border-b border-white/10"
        >
          <p className="text-sm font-medium text-[#a1a1aa] mb-4">Projects</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[#f4f3ee]">
            Products shipped and systems in motion.
          </h1>
          <p className="mt-6 text-base md:text-lg leading-[1.68] text-[#d4d4d8]/85 max-w-[54ch]">
            From B2B GST reconciliation and real-time sports draft rooms to hyperlocal retail tools — built from user conversations through live deployment.
          </p>
        </motion.div>

        {/* Project Grid — Compliance Shield featured full-width, others balanced 2x2 below */}
        <section
          aria-label="Project list"
          className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7 items-stretch"
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              featured={index === 0}
              onOpenSampleDemo={() => setDemoModalOpen(true)}
            />
          ))}
        </section>

        <SampleDataDemoModal
          isOpen={demoModalOpen}
          onClose={() => setDemoModalOpen(false)}
          autoLoad={false}
        />

        {/* How I Work — Discovery → PRD → Prototype → Measure & Iterate (replaces generic skills list) */}
        <div className="mt-24 md:mt-32 pt-16 border-t border-white/10">
          <HowIWorkStrip />
        </div>

        {/* Quiet closing link band */}
        <div className="mt-20 md:mt-24 pt-10 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-sm md:text-base text-[#a1a1aa]">
            Curious how these products evolved step by step?
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/experience"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#f4f3ee] hover:text-[#e5a93b] transition-colors border-b border-white/25 hover:border-[#e5a93b] pb-1 whitespace-nowrap"
            >
              <span>Read the Journey</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#a1a1aa] hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
            >
              <span>Get in touch</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
