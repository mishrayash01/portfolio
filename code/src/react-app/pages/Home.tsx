import { Link } from "react-router";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navigation from "@/react-app/components/Navigation";
import Hero from "@/react-app/components/Hero";
import About from "@/react-app/components/About";
import FAQ from "@/react-app/components/FAQ";
import PageMeta from "@/react-app/components/PageMeta";
import { projects, personalInfo } from "@/data/portfolio";

const pillars = [
  {
    index: "01",
    title: "Market Discovery",
    description:
      "Validating pain points face-to-face with local merchants and end users before committing engineering hours.",
  },
  {
    index: "02",
    title: "Rapid Product Engineering",
    description:
      "Turning product requirements into live web applications quickly with React, TypeScript, and AI-assisted development.",
  },
  {
    index: "03",
    title: "Go-To-Market & Execution",
    description:
      "Planning bootstrapped pilot launches and operating under pressure, shaped by years of competitive cricket and martial arts.",
  },
];

const featuredWorks = projects.map((project, idx) => ({
  ...project,
  index: String(idx + 1).padStart(2, "0"),
  category:
    project.title === "Squad X"
      ? "Real-Time Web App · ~150 opening-day clicks"
      : project.title === "GroVize Merchant"
      ? "B2B SaaS · Inventory & Billing"
      : project.title.startsWith("GroVize Mart")
      ? "B2C Marketplace · Mobile-First UX"
      : "Brand & Lead Generation · Web",
  summary:
    project.title === "Squad X"
      ? "Live player-auction platform replacing Excel spreadsheets with code-based room joins and a synchronized 1–2–3 bid countdown."
      : project.title === "GroVize Merchant"
      ? "Desktop-web operational hub helping Kirana shopkeepers manage inventory and run digital billing."
      : project.title.startsWith("GroVize Mart")
      ? "Customer-facing hyperlocal ordering interface designed for discovering and ordering from local stores."
      : "Official GroVize site built to present the product vision to investors, incubators, and early beta users.",
}));

export default function HomePage() {
  return (
    <div className="relative w-full min-h-screen bg-[#09090b] text-[#f4f3ee] overflow-x-hidden">
      <PageMeta
        title="Yash Mishra — Founder & Product Engineer"
        description="Personal portfolio of Yash Mishra. Explore Squad X, GroVize, product strategy, engineering work, and how to get in touch."
      />
      <Navigation />

      <main>
        <Hero />
        <About />

        {/* Selected Works — clean hairline editorial index */}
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

            <div className="divide-y divide-white/10 border-y border-white/10">
              {featuredWorks.map((work, i) => (
                <motion.a
                  key={work.title}
                  href={work.url}
                  target="_blank"
                  rel="noopener noreferrer"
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
                    <h3 className="font-display text-xl md:text-2xl font-medium tracking-[-0.015em] text-[#f4f3ee] group-hover:text-[#e5a93b] transition-colors">
                      {work.title}
                    </h3>
                    <p className="mt-1.5 text-xs md:text-sm text-[#a1a1aa]">
                      {work.category}
                    </p>
                  </div>

                  <p className="md:col-span-6 text-sm md:text-[15px] leading-[1.65] text-[#d4d4d8]/85 max-w-[54ch]">
                    {work.summary}
                  </p>

                  <div className="md:col-span-1 flex md:justify-end">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#a1a1aa] group-hover:text-[#f4f3ee] transition-colors">
                      <span className="md:sr-only">Open live project</span>
                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* Approach / Disciplines */}
        <section
          aria-labelledby="approach-heading"
          className="w-full bg-[#09090b] py-24 md:py-32"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 md:mb-16">
              <div>
                <p className="text-sm font-medium text-[#a1a1aa] mb-3">
                  How I Work
                </p>
                <h2
                  id="approach-heading"
                  className="font-display text-3xl md:text-5xl font-semibold tracking-[-0.025em] text-[#f4f3ee] leading-[1.1] max-w-[18ch]"
                >
                  From field notes to live software
                </h2>
              </div>

              <Link
                to="/experience"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#f4f3ee] hover:text-[#e5a93b] transition-colors duration-150 border-b border-white/25 hover:border-[#e5a93b] pb-1 w-fit whitespace-nowrap shrink-0"
              >
                <span>Full journey timeline</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 pt-10 border-t border-white/10">
              {pillars.map((pillar) => (
                <div key={pillar.index} className="space-y-4">
                  <p className="font-mono-index text-xs text-[#e5a93b]">
                    {pillar.index}
                  </p>
                  <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-[#f4f3ee]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm md:text-[15px] leading-[1.68] text-[#a1a1aa] max-w-[38ch]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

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
                href={`mailto:${personalInfo.email}`}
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
            <p>© {new Date().getFullYear()} Yash Mishra</p>
            <div className="flex items-center gap-6">
              <a
                href="https://github.com/mishrayash01"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/yash-mishra-b90782332/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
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