import { Link, useParams } from "react-router";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Eye,
  Gavel,
  Sparkles,
  Users,
} from "lucide-react";
import Navigation from "@/react-app/components/Navigation";
import PageMeta from "@/react-app/components/PageMeta";
import SquadXVideo from "@/react-app/components/SquadXVideo";
import FlowArchitectureToggle from "@/react-app/components/FlowArchitectureToggle";
import { CaseStudyBreakdown } from "@/react-app/components/CaseStudySections";
import NotFoundPage from "@/react-app/pages/NotFound";
import { projects } from "@/data/portfolio";

const SQUAD_X_ROLES = [
  {
    index: "01",
    role: "Auctioneer",
    title: "Run the desk",
    detail:
      "Sign in to create rooms, set team purses, spin the host-only draw wheel, undo bids on misclicks, and save dated results to History.",
    icon: Gavel,
    accent: "text-[#e5a93b]",
  },
  {
    index: "02",
    role: "Team Owners",
    title: "Join with a code",
    detail:
      "No login required. Open the private Owner link, claim your team, and bid live as your remaining purse updates in real time.",
    icon: Users,
    accent: "text-[#38bdf8]",
  },
  {
    index: "03",
    role: "Spectators",
    title: "Watch read-only",
    detail:
      "Share a separate Spectator code with fans and players. Owner controls and private details stay hidden automatically.",
    icon: Eye,
    accent: "text-emerald-300",
  },
];

export default function ProjectCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const isSquadX = project.slug === "squad-x";
  const isGroVize = project.slug.startsWith("grovize-");
  const siblingGroVize = isGroVize
    ? projects.filter((p) => p.slug.startsWith("grovize-") && p.slug !== project.slug)
    : [];

  return (
    <div className="relative min-h-screen bg-[#070a0f] text-[#f4f3ee] overflow-x-hidden">
      <PageMeta
        title={`${project.title} — Case Study | Yash Mishra`}
        description={project.summary}
      />

      {/* Ambient midnight slate lighting */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_-10%,rgba(14,35,58,0.85),rgba(7,10,15,0.95)_62%,#070a0f_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_35%,#000_20%,transparent_100%)]" />
        <div className="absolute -top-28 -right-24 w-[32rem] h-[32rem] rounded-full bg-[#e5a93b]/[0.08] blur-[130px]" />
        <div className="absolute top-[40%] -left-28 w-[34rem] h-[34rem] rounded-full bg-[#38bdf8]/[0.09] blur-[140px]" />
      </div>

      <Navigation />

      <main className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 pt-28 md:pt-36 pb-24 md:pb-32">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#a1a1aa] hover:text-[#f4f3ee] transition-colors mb-8"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        {/* Case study header */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="pb-12 md:pb-14 border-b border-white/10"
        >
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono-index text-[11px] uppercase tracking-[0.06em] ${
                isGroVize
                  ? "border-[#e5a93b]/40 bg-[#e5a93b]/10 text-[#e5a93b]"
                  : "border-[#38bdf8]/40 bg-[#38bdf8]/10 text-[#38bdf8]"
              }`}
            >
              <Sparkles size={12} aria-hidden="true" />
              {project.badge || "Product Case Study"}
            </span>
            <span className="font-mono-index text-xs text-[#a1a1aa]">
              {project.category}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[#f4f3ee] max-w-[20ch]">
            {project.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg md:text-xl leading-[1.6] text-[#d4d4d8] max-w-[58ch]">
            {project.summary}
          </p>

          <div className="mt-4 space-y-3 text-sm sm:text-[15px] leading-[1.7] text-[#a1a1aa] max-w-[66ch]">
            {project.description.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors whitespace-nowrap"
            >
              <span>Visit Live Site</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <a
              href="#pm-case-study"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4d4d8] hover:text-[#e5a93b] border-b border-white/25 hover:border-[#e5a93b] pb-0.5 transition-colors whitespace-nowrap"
            >
              <span>Jump to PM Brief</span>
            </a>
          </div>

          <dl className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
            <div>
              <dt className="text-xs text-[#a1a1aa]">Live URL</dt>
              <dd className="mt-1 font-mono-index text-[#f4f3ee] break-all">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#e5a93b] transition-colors"
                >
                  {project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#a1a1aa]">Stack &amp; Approach</dt>
              <dd className="mt-1 text-[#f4f3ee]">{project.stack}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#a1a1aa]">Status</dt>
              <dd className="mt-1 text-[#f4f3ee]">
                {project.caseStudy.nextStepsOrPostMortem.statusLabel}
              </dd>
            </div>
          </dl>
        </motion.header>

        {/* Squad X Launch Demo Video + 3-Role Floor */}
        {isSquadX && (
          <>
            <section
              aria-labelledby="squadx-demo-heading"
              className="mt-16 md:mt-20 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#a1a1aa] mb-2">
                    Launch Demo
                  </p>
                  <h2
                    id="squadx-demo-heading"
                    className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-[#f4f3ee]"
                  >
                    Spreadsheets weren&apos;t built for auction night
                  </h2>
                </div>
                <p className="font-mono-index text-xs text-[#38bdf8]">
                  Cricket · Football · Hockey · Badminton · Kabaddi · Basketball · Esports
                </p>
              </div>

              <SquadXVideo autoPlay />
            </section>

            <section
              aria-labelledby="squadx-roles-heading"
              className="mt-16 md:mt-20 pt-14 border-t border-white/10"
            >
              <div className="max-w-2xl mb-10">
                <p className="text-sm font-medium text-[#a1a1aa] mb-2">
                  Room Architecture
                </p>
                <h2
                  id="squadx-roles-heading"
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#f4f3ee]"
                >
                  Three roles. One synchronized floor.
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SQUAD_X_ROLES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.index}
                      className="rounded-xl border border-white/10 bg-[#0d131d]/75 p-6 space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono-index text-xs uppercase tracking-[0.06em] ${item.accent}`}
                        >
                          {item.index} · {item.role}
                        </span>
                        <Icon
                          size={17}
                          aria-hidden="true"
                          className={item.accent}
                        />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[#f4f3ee]">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-[1.65] text-[#a1a1aa]">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {/* Lightweight inline SVG User Flow / Architecture toggle on every case study */}
        <section
          aria-labelledby="flow-arch-heading"
          className="mt-16 md:mt-20 space-y-5"
        >
          <div>
            <p className="text-sm font-medium text-[#a1a1aa] mb-2">
              System Snapshot
            </p>
            <h2
              id="flow-arch-heading"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#f4f3ee]"
            >
              User Flow &amp; Architecture
            </h2>
          </div>

          <FlowArchitectureToggle
            title={project.title}
            userFlow={project.userFlow}
            architecture={project.architecture}
          />
        </section>

        {/* Standardized 5-Section PM Case Study Breakdown */}
        <CaseStudyBreakdown
          caseStudy={project.caseStudy}
          heading={
            isGroVize
              ? `${project.title} — Post-Mortem PM Brief`
              : `${project.title} — Product Management Brief`
          }
        />

        {/* Sibling GroVize post-mortem cross-links */}
        {siblingGroVize.length > 0 && (
          <section
            aria-label="Other GroVize case studies"
            className="mt-16 pt-12 border-t border-white/10 space-y-5"
          >
            <p className="text-sm font-medium text-[#a1a1aa]">
              More from the GroVize post-mortem series
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {siblingGroVize.map((sib) => (
                <Link
                  key={sib.slug}
                  to={sib.caseStudyPath}
                  className="group rounded-xl border border-white/10 bg-[#0d131d]/70 hover:border-[#e5a93b]/45 p-5 flex items-center justify-between gap-4 transition-colors"
                >
                  <div>
                    <p className="font-display text-lg font-medium text-[#f4f3ee] group-hover:text-[#e5a93b] transition-colors">
                      {sib.title}
                    </p>
                    <p className="mt-1 text-xs text-[#a1a1aa]">{sib.category}</p>
                  </div>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="text-[#a1a1aa] group-hover:text-[#e5a93b] shrink-0"
                  />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Closing link band */}
        <div className="mt-20 pt-10 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-sm text-[#a1a1aa]">
            Explore more case studies or reach out directly.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f4f3ee] hover:text-[#e5a93b] border-b border-white/25 hover:border-[#e5a93b] pb-0.5 transition-colors"
            >
              <span>All projects</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="text-sm font-medium text-[#a1a1aa] hover:text-[#f4f3ee] transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
