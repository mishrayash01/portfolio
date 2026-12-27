import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navigation from "@/react-app/components/Navigation";
import PageMeta from "@/react-app/components/PageMeta";
import { projects, skills } from "@/data/portfolio";

type ProjectItem = (typeof projects)[number];

const BACKGROUND_VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4";

function getUrl(url: string) {
  if (url.startsWith("https://")) return url;
  if (url.startsWith("http://")) return url.replace("http://", "https://");
  return `https://${url}`;
}

function getCategory(title: string) {
  if (title === "Squad X") return "Real-Time Web App · Launch";
  if (title === "GroVize Merchant") return "B2B SaaS · Inventory & Billing";
  if (title.startsWith("GroVize Mart")) return "B2C Marketplace · Mobile-First";
  return "Web · Brand & Lead Generation";
}

function ProjectCard({
  project,
  index,
  featured = false,
}: {
  project: ProjectItem;
  index: number;
  featured?: boolean;
}) {
  const projectUrl = getUrl(project.url);
  const idx = String(index + 1).padStart(2, "0");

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
          ? "md:col-span-2 lg:col-span-3 bg-[#10141e]/80 border-[#e5a93b]/40 hover:border-[#e5a93b]/75 shadow-[0_0_36px_-14px_rgba(229,169,59,0.28)]"
          : "bg-[#0d121b]/75 border-white/10 hover:border-[#38bdf8]/45 hover:bg-[#101724]/85 hover:shadow-[0_0_28px_-14px_rgba(56,189,248,0.28)]"
      }`}
    >
      {/* Quiet unboxed metadata header */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs mb-5">
        <div className="flex items-center gap-2 text-[#a1a1aa]">
          <span
            className={`font-mono-index ${
              featured ? "text-[#e5a93b]" : "text-[#38bdf8]"
            }`}
          >
            {idx}
          </span>
          <span aria-hidden="true">·</span>
          <span>{getCategory(project.title)}</span>
        </div>

        {featured && (
          <span className="font-mono-index text-[#f4f3ee]/90">
            ~150 clicks on opening day
          </span>
        )}
      </div>

      <div
        className={`flex-1 ${
          featured
            ? "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            : "flex flex-col"
        }`}
      >
        <div className={featured ? "lg:col-span-5" : ""}>
          <h2
            className={`font-display font-semibold tracking-[-0.02em] leading-[1.15] text-[#f4f3ee] ${
              featured ? "text-3xl sm:text-4xl" : "text-2xl"
            }`}
          >
            {project.title}
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-[#a1a1aa] leading-[1.55]">
            {project.stack}
          </p>
        </div>

        <div
          className={`space-y-3 text-sm sm:text-[15px] leading-[1.68] text-[#d4d4d8]/85 ${
            featured ? "lg:col-span-7" : "mt-5 flex-1"
          }`}
        >
          {project.description.map((desc, i) => (
            <p key={i}>{desc}</p>
          ))}
        </div>
      </div>

      <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
        <a
          href={projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 text-sm font-medium transition-colors duration-150 ${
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

        <span className="text-xs text-[#a1a1aa] truncate max-w-[180px] sm:max-w-[260px]">
          {projectUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </span>
      </div>
    </motion.article>
  );
}

const skillGroups = [
  {
    index: "01",
    title: "Product Management",
    accent: "text-[#e5a93b]",
    items: skills.productManagement,
  },
  {
    index: "02",
    title: "Technical Stack",
    accent: "text-[#38bdf8]",
    items: skills.technicalStack,
  },
  {
    index: "03",
    title: "Tools",
    accent: "text-[#e5a93b]",
    items: skills.tools,
  },
  {
    index: "04",
    title: "Leadership & Execution",
    accent: "text-[#38bdf8]",
    items: skills.softSkills,
  },
];

export default function ProjectsPage() {
  const bgVideoRef = useRef<HTMLVideoElement>(null);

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
        title="Projects — Squad X, GroVize & Skills | Yash Mishra"
        description="Explore shipped projects by Yash Mishra including Squad X and the GroVize ecosystem, plus product management and engineering capabilities."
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
            From real-time sports draft rooms to hyperlocal retail tools — built from user conversations through live deployment.
          </p>
        </motion.div>

        {/* Project Grid — Squad X featured full-width, GroVize builds balanced below */}
        <section
          aria-label="Project list"
          className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 items-stretch"
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              featured={index === 0}
            />
          ))}
        </section>

        {/* Skills & Expertise — clean hairline editorial matrix (zero pill clutter) */}
        <section
          aria-labelledby="skills-heading"
          className="mt-24 md:mt-32 pt-16 border-t border-white/10"
        >
          <div className="max-w-xl mb-12 md:mb-14">
            <p className="text-sm font-medium text-[#a1a1aa] mb-3">
              Capabilities
            </p>
            <h2
              id="skills-heading"
              className="font-display text-3xl md:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#f4f3ee]"
            >
              Skills &amp; toolkit
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {skillGroups.map((group, idx) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pt-6 border-t border-white/10"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className={`font-mono-index text-xs ${group.accent}`}>
                    {group.index}
                  </span>
                  <h3 className="font-display text-xl font-medium tracking-[-0.015em] text-[#f4f3ee]">
                    {group.title}
                  </h3>
                </div>

                <ul className="space-y-2.5 text-sm sm:text-[15px] leading-[1.6] text-[#d4d4d8]/85">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-2.5 last:border-b-0 last:pb-0 transition-colors hover:text-[#f4f3ee]"
                    >
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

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
