import { motion } from "framer-motion";

const overview = [
  { label: "Current build", value: "Squad X & GroVize" },
  { label: "Focus", value: "Product strategy, web engineering & AI workflows" },
  { label: "Education", value: "B.Tech IT, AKGEC" },
  { label: "Based in", value: "Delhi, India" },
];

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full bg-[#09090b] py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <h2
              id="about-heading"
              className="text-sm font-medium tracking-[0.02em] text-[#a1a1aa]"
            >
              About
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <p className="font-display text-2xl md:text-[2.1rem] lg:text-[2.35rem] font-medium leading-[1.32] tracking-[-0.02em] text-[#f4f3ee] max-w-[34ch]">
              As an Information Technology undergrad at AKGEC, I work where product strategy meets engineering.
            </p>
            <p className="mt-6 text-base md:text-lg leading-[1.7] text-[#a1a1aa] max-w-[60ch]">
              Before writing code, I spend time understanding the people who will actually use the product. From interviewing Kirana store owners about inventory leakage to shipping full-stack MVPs with AI-assisted workflows, I build software focused on real adoption and measurable business outcomes.
            </p>
          </motion.div>
        </div>

        {/* Clean editorial summary row */}
        <div className="mt-16 md:mt-24 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {overview.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <p className="text-xs font-medium tracking-[0.02em] text-[#a1a1aa]">
                {item.label}
              </p>
              <p className="text-sm md:text-[15px] leading-[1.55] text-[#f4f3ee]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
