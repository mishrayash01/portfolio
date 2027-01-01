import { useRef } from "react";
import { Link } from "react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navigation from "@/react-app/components/Navigation";
import PageMeta from "@/react-app/components/PageMeta";
import SquadXVideo from "@/react-app/components/SquadXVideo";

interface ImpactBullet {
  label: string;
  detail: string;
}

interface ExperienceEntry {
  id: number;
  index: string;
  phase: string;
  role: string;
  company: string;
  focus: string;
  impact: string | ImpactBullet[];
  stack: string[];
  link?: {
    label: string;
    url: string;
  };
  highlight?: string;
}

const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 1,
    index: "01",
    phase: "Launch",
    role: "Creator & Product Engineer",
    company: "Squad X",
    focus: "Real-Time Sports Auction Platform",
    impact: [
      {
        label: "The problem",
        detail:
          "Local sports tournaments and fantasy leagues still run player auctions through bloated Excel sheets over screen share or WhatsApp — slow, error-prone, and flat on draft day.",
      },
      {
        label: "Frictionless onboarding",
        detail:
          "Designed a code-based room model where only the host creates an account, so bidders join a one-hour draft without signup friction.",
      },
      {
        label: "Real-time bid engine",
        detail:
          "Built a synchronized 1–2–3 countdown mechanism to handle concurrent bids cleanly without race conditions or device-clock drift.",
      },
    ],
    highlight: "~150 clicks on opening day",
    link: {
      label: "Visit Squad X",
      url: "https://squadx-alpha.vercel.app",
    },
    stack: ["Real-Time State", "Product Architecture", "UX Systems", "Vercel"],
  },
  {
    id: 2,
    index: "02",
    phase: "Phase 1",
    role: "Solo Founder (Bootstrapped)",
    company: "GroVize (Post-Mortem Archive)",
    focus: "Market Research & Problem Discovery",
    impact:
      "Identified inventory and billing inefficiencies in India's neighborhood retail market. Interviewed local Kirana store owners face-to-face to validate the core problem before writing code.",
    stack: ["User Research", "B2B Strategy", "Problem Validation"],
  },
  {
    id: 3,
    index: "03",
    phase: "Phase 2",
    role: "Product Builder (B2B)",
    company: "GroVize Merchant MVP",
    focus: "Rapid Prototyping & Store Operations",
    impact:
      "Architected a desktop-web application helping shopkeepers manage inventory and process digital billing, serving as the day-to-day operational hub for retailers.",
    stack: ["TypeScript", "JavaScript", "React", "Billing Workflows"],
  },
  {
    id: 4,
    index: "04",
    phase: "Phase 3",
    role: "Product Architect (B2C)",
    company: "GroVize Mart",
    focus: "Hyperlocal Marketplace Flow",
    impact:
      "Built the customer-facing ordering interface so buyers can discover and order directly from nearby retailers, centered on a responsive, mobile-first flow.",
    stack: ["TypeScript", "React 19", "Framer Motion", "Firebase"],
  },
  {
    id: 5,
    index: "05",
    phase: "Phase 4",
    role: "Frontend Developer",
    company: "GroVize Official Website",
    focus: "Product Narrative & Lead Generation",
    impact:
      "Shipped the official GroVize landing page to present the product vision to potential investors and early beta testers, pairing AI-assisted workflows with a sharp visual presentation.",
    stack: ["TypeScript", "React (Vite)", "Tailwind CSS", "Conversion Copy"],
  },
  {
    id: 6,
    index: "06",
    phase: "Phase 5",
    role: "Product Lead",
    company: "GroVize Ecosystem",
    focus: "Product Strategy & Go-To-Market",
    impact:
      "Shaped the dual-platform SaaS and marketplace model for local retail on a bootstrapped budget. GroVize did not achieve sustainable counter-level retention and is preserved as an honest post-mortem on switching costs and two-sided cold starts.",
    stack: ["Product Strategy", "B2B Sales", "GTM Execution", "Resource Planning"],
  },
  {
    id: 7,
    index: "07",
    phase: "Background",
    role: "Athlete & Competitor",
    company: "Sports Leadership & Discipline",
    focus: "High-Pressure Execution & Team Dynamics",
    impact: [
      {
        label: "Cricket",
        detail:
          "Gold at the KITE Inter-College Tournament (Raan'26); Player of the Tournament and Best Bowler at the AKGEC Fit-India Tournament (2025); 3× Man of the Match (Inter-School, 2023); 100+ local tournaments played (2022–2024).",
      },
      {
        label: "Martial arts",
        detail:
          "State-level Taekwondo athlete representing Lucknow (Dan 1 belt), built through daily training and competitive discipline.",
      },
      {
        label: "Other sports",
        detail:
          "Active competitor across cricket, football, and badminton.",
      },
    ],
    stack: ["Strategic Execution", "Team Leadership", "Discipline", "Resilience"],
  },
];

function TimelineItem({
  exp,
  index,
}: {
  exp: ExperienceEntry;
  index: number;
}) {
  const isLeft = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`relative grid grid-cols-1 md:grid-cols-2 md:gap-16 items-start`}
    >
      {/* Spine node dot with subtle glow */}
      <span
        aria-hidden="true"
        className={`absolute left-0 md:left-1/2 top-7 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#070a0f] border z-10 ${
          exp.id === 1
            ? "border-[#e5a93b] shadow-[0_0_12px_rgba(229,169,59,0.85)]"
            : "border-[#38bdf8] shadow-[0_0_10px_rgba(56,189,248,0.65)]"
        }`}
      />

      {/* Horizontal hairline connector on desktop */}
      <span
        aria-hidden="true"
        className={`hidden md:block absolute top-[32px] h-px w-8 ${
          isLeft
            ? "right-1/2 bg-gradient-to-l from-[#38bdf8]/50 to-white/10"
            : "left-1/2 bg-gradient-to-r from-[#38bdf8]/50 to-white/10"
        }`}
      />

      {/* Card column placed on alternating side */}
      <div
        className={`pl-8 md:pl-0 ${
          isLeft ? "md:col-start-1 md:pr-2" : "md:col-start-2 md:pl-2"
        }`}
      >
        <div
          className={`group rounded-xl border backdrop-blur-md p-6 sm:p-8 transition-all duration-200 ${
            exp.id === 1
              ? "bg-[#11151f]/85 border-[#e5a93b]/40 hover:border-[#e5a93b]/75 shadow-[0_0_32px_-12px_rgba(229,169,59,0.28)]"
              : "bg-[#0d131d]/75 border-white/10 hover:border-[#38bdf8]/45 hover:bg-[#101826]/85 hover:shadow-[0_0_28px_-14px_rgba(56,189,248,0.3)]"
          }`}
        >
          {/* Quiet unboxed metadata line */}
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs mb-4">
            <div className="flex items-center gap-2 text-[#a1a1aa]">
              <span className="font-mono-index text-[#e5a93b]">
                {exp.index}
              </span>
              <span aria-hidden="true">·</span>
              <span>{exp.phase}</span>
            </div>

            {exp.highlight && (
              <span className="font-mono-index text-[#f4f3ee]/90">
                {exp.highlight}
              </span>
            )}
          </div>

          <h2 className="font-display text-2xl sm:text-[1.65rem] font-semibold tracking-[-0.02em] leading-[1.18] text-[#f4f3ee]">
            {exp.role}
          </h2>
          <p className="mt-1.5 text-sm text-[#a1a1aa]">
            <span>{exp.company}</span>
            <span aria-hidden="true" className="mx-2 text-white/25">
              /
            </span>
            <span className="text-[#d4d4d8]">{exp.focus}</span>
          </p>

          <div className="mt-6">
            {Array.isArray(exp.impact) ? (
              <ul className="space-y-3 text-sm sm:text-[15px] leading-[1.65] text-[#a1a1aa]">
                {exp.impact.map((item) => (
                  <li key={item.label}>
                    <span className="font-medium text-[#f4f3ee]">
                      {item.label}:
                    </span>{" "}
                    {item.detail}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm sm:text-[15px] leading-[1.68] text-[#a1a1aa]">
                {exp.impact}
              </p>
            )}
          </div>

          {exp.id === 1 && (
            <div className="mt-6">
              <SquadXVideo compact autoPlay />
            </div>
          )}

          {/* Unboxed stack metadata + optional live link */}
          <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs leading-[1.6] text-[#a1a1aa]">
              {exp.stack.join("  ·  ")}
            </p>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              {exp.id === 1 && (
                <Link
                  to="/projects/squad-x"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#38bdf8] hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
                >
                  <span>Case Study</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              )}
              {exp.link && (
                <a
                  href={exp.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f4f3ee] hover:text-[#e5a93b] transition-colors whitespace-nowrap"
                >
                  <span>{exp.link.label}</span>
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function JourneyPage() {
  const timelineRef = useRef<HTMLDivElement>(null);

  // Scroll-driven vertical progress wire
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 65%", "end 80%"],
  });

  const wireScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="relative min-h-screen bg-[#070a0f] text-[#f4f3ee] overflow-x-hidden">
      <PageMeta
        title="Journey — Squad X, GroVize & Experience | Yash Mishra"
        description="Follow Yash Mishra's journey from launching Squad X and building GroVize to competitive cricket and state-level Taekwondo discipline."
      />
      {/* Lively animated dark atmosphere & restrained neon rim lighting */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        {/* Deep midnight tonal wash */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(14,35,58,0.85),rgba(7,10,15,0.95)_60%,#070a0f_100%)]" />

        {/* Subtle masked architectural grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_40%,#000_25%,transparent_100%)]" />

        {/* Slowly drifting electric cyan light pool */}
        <motion.div
          animate={{ x: [0, 36, -18, 0], y: [0, -24, 28, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-24 w-[38rem] h-[38rem] rounded-full bg-[#22d3ee]/[0.13] blur-[120px]"
        />

        {/* Slowly drifting warm amber light pool */}
        <motion.div
          animate={{ x: [0, -32, 22, 0], y: [0, 30, -20, 0], scale: [1, 0.95, 1.07, 1] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[30%] -right-32 w-[36rem] h-[36rem] rounded-full bg-[#e5a93b]/[0.12] blur-[130px]"
        />

        {/* Deep electric blue horizon glow */}
        <motion.div
          animate={{ x: [0, 28, -28, 0], opacity: [0.55, 0.85, 0.55] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 left-1/3 w-[44rem] h-[28rem] rounded-full bg-[#3b82f6]/[0.14] blur-[130px]"
        />
      </div>

      <Navigation />

      <main className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 pt-32 md:pt-40 pb-24 md:pb-32">
        {/* Editorial page header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl pb-14 md:pb-20 border-b border-white/10"
        >
          <p className="text-sm font-medium text-[#a1a1aa] mb-4">Journey</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[#f4f3ee]">
            Building products from first conversation to launch.
          </h1>
          <p className="mt-6 text-base md:text-lg leading-[1.68] text-[#a1a1aa] max-w-[56ch]">
            A timeline of shipped products, market discovery, and the discipline behind them — from launching Squad X on draft day to shaping GroVize for local retail.
          </p>
        </motion.div>

        {/* Scroll-linked timeline */}
        <div
          ref={timelineRef}
          className="relative mt-16 md:mt-24 py-4"
        >
          {/* Base hairline track */}
          <div
            aria-hidden="true"
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/15 -translate-x-1/2"
          />

          {/* Scroll-driven luminous gradient progress wire */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: wireScale }}
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#e5a93b] via-[#38bdf8] to-[#22d3ee] -translate-x-1/2 origin-top shadow-[0_0_16px_rgba(56,189,248,0.65)]"
          />

          <div className="space-y-12 md:space-y-16">
            {EXPERIENCES.map((exp, index) => (
              <TimelineItem key={exp.id} exp={exp} index={index} />
            ))}
          </div>
        </div>

        {/* Quiet closing link band */}
        <div className="mt-20 md:mt-28 pt-10 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-sm md:text-base text-[#a1a1aa]">
            Want to see the live builds and full skill stack?
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#f4f3ee] hover:text-[#e5a93b] transition-colors border-b border-white/25 hover:border-[#e5a93b] pb-1 whitespace-nowrap"
            >
              <span>View Projects</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#a1a1aa] hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
            >
              <span>Contact</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}