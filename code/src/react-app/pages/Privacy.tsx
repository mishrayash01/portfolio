import { Link } from "react-router";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/react-app/components/Navigation";
import PageMeta from "@/react-app/components/PageMeta";
import { personalInfo } from "@/data/portfolio";

const sections = [
  {
    index: "01",
    title: "What this site collects",
    body: "This is a static personal portfolio with no user accounts, no advertising trackers, and no third-party analytics cookies. No personal data is automatically collected or sold when you browse.",
  },
  {
    index: "02",
    title: "Contact form & direct messages",
    body: "When you fill out the contact form, your message is prepared directly in your browser so you can send it through your own email app. Nothing is saved to a remote database or shared with any third party. Your email and message are used solely to reply to your inquiry.",
  },
  {
    index: "03",
    title: "Local browser storage",
    body: "The contact form stores only a temporary timestamp in your browser's local storage to enforce a short anti-spam cooldown between submissions. You can clear this anytime in your browser settings.",
  },
  {
    index: "04",
    title: "Third-party services & links",
    body: "This site loads fonts from Google Fonts, an ambient background video on the Projects page from CloudFront, and links to external websites such as Squad X, GroVize, GitHub, and LinkedIn. Those external sites operate under their own privacy policies.",
  },
  {
    index: "05",
    title: "Updates & contact",
    body: `If you have any questions about this policy or want to remove a prior email thread, reach out directly at ${personalInfo.email}.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="relative min-h-screen bg-[#070a0f] text-[#f4f3ee] overflow-x-hidden">
      <PageMeta
        title="Privacy Policy | Yash Mishra"
        description="Plain-language privacy policy for Yash Mishra's personal portfolio covering contact messages, local storage, and third-party links."
      />

      <Navigation />

      <main className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 pt-32 md:pt-40 pb-24 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="pb-12 border-b border-white/10"
        >
          <p className="text-sm font-medium text-[#a1a1aa] mb-4">
            Privacy Policy · Last updated December 2026
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#f4f3ee]">
            Your data stays yours.
          </h1>
          <p className="mt-5 text-base md:text-lg leading-[1.68] text-[#a1a1aa] max-w-[58ch]">
            A straightforward summary of how this portfolio handles visitor information and external services.
          </p>
        </motion.div>

        <div className="divide-y divide-white/10">
          {sections.map((section) => (
            <section key={section.index} className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
              <div className="md:col-span-4 flex items-baseline gap-3">
                <span className="font-mono-index text-xs text-[#e5a93b]">
                  {section.index}
                </span>
                <h2 className="font-display text-lg font-medium text-[#f4f3ee]">
                  {section.title}
                </h2>
              </div>
              <p className="md:col-span-8 text-sm sm:text-[15px] leading-[1.7] text-[#a1a1aa]">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#f4f3ee] hover:text-[#e5a93b] transition-colors border-b border-white/25 hover:border-[#e5a93b] pb-1"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
