import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

const faqs = [
  {
    question: "How do you approach building a new product from scratch?",
    answer:
      "I start with direct user conversations before writing a line of code — mapping the workflow, validating whether the problem is painful enough to change behavior, then shipping the smallest working prototype that tests the riskiest assumption quickly.",
  },
  {
    question: "What was GroVize, and what did you learn from its post-mortem?",
    answer:
      "GroVize was a dual-platform B2B and B2C experiment built to solve inventory and billing friction for local Kirana retailers. It didn't make it to scale, so I treat it as a structured post-mortem — the experience taught me far more about merchant adoption barriers, distribution reality, unit economics, and knowing when to kill or narrow scope than a textbook ever could.",
  },
  {
    question: "Are you more focused on product management or engineering?",
    answer:
      "I sit right at the overlap. I think in user problems, trade-offs, and go-to-market strategy like a product manager, while using modern web tooling and AI-assisted engineering to prototype, test, and ship interfaces without waiting on long handoff cycles.",
  },
  {
    question: "What kinds of roles or teams are the best fit?",
    answer:
      "Product Management, Associate Product Manager (APM), Founder's Office, or product-minded frontend roles — especially teams that value fast iteration, direct customer feedback, and pragmatic execution over slide decks.",
  },
  {
    question: "How can I reach you fastest?",
    answer:
      "Email yashmishra1102005@gmail.com directly, use the message form on the Contact page, or connect on LinkedIn. I'm based in Delhi, India.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full bg-[#101013] border-t border-white/10 py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#a1a1aa] mb-3">FAQ</p>
            <h2
              id="faq-heading"
              className="font-display text-3xl md:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#f4f3ee]"
            >
              Common questions
            </h2>
            <p className="mt-4 text-sm md:text-[15px] leading-[1.65] text-[#a1a1aa] max-w-[32ch]">
              How I think about product work, lessons learned, and how to connect.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left group"
                  >
                    <span className="font-display text-lg md:text-xl font-medium tracking-[-0.015em] text-[#f4f3ee] group-hover:text-[#e5a93b] transition-colors">
                      {item.question}
                    </span>
                    <span className="shrink-0 text-[#a1a1aa] group-hover:text-[#e5a93b] transition-colors">
                      {isOpen ? (
                        <Minus size={18} aria-hidden="true" />
                      ) : (
                        <Plus size={18} aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-sm md:text-[15px] leading-[1.7] text-[#a1a1aa] max-w-[64ch]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
