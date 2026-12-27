import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Navigation from "@/react-app/components/Navigation";
import { personalInfo } from "@/data/portfolio";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const contactDetails = [
    {
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      action: "copy" as const,
    },
    {
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/\s+/g, "")}`,
      icon: Phone,
    },
    {
      label: "Location",
      value: personalInfo.location,
      href: null,
      icon: MapPin,
    },
  ];

  const socialLinks = [
    {
      label: "GitHub",
      handle: "@mishrayash01",
      href: "https://github.com/mishrayash01",
      icon: Github,
    },
    {
      label: "LinkedIn",
      handle: "yash-mishra",
      href: "https://www.linkedin.com/in/yash-mishra-b90782332/",
      icon: Linkedin,
    },
    {
      label: "Gmail",
      handle: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#070a0f] text-[#f4f3ee] overflow-x-hidden">
      {/* Subtle animated midnight atmosphere matching Journey */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(14,35,58,0.8),rgba(7,10,15,0.95)_60%,#070a0f_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_40%,#000_25%,transparent_100%)]" />

        <motion.div
          animate={{ x: [0, -28, 18, 0], y: [0, 24, -18, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-28 -right-24 w-[34rem] h-[34rem] rounded-full bg-[#e5a93b]/[0.11] blur-[130px]"
        />
        <motion.div
          animate={{ x: [0, 26, -20, 0], y: [0, -20, 24, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-32 -left-24 w-[36rem] h-[36rem] rounded-full bg-[#38bdf8]/[0.11] blur-[130px]"
        />
      </div>

      <Navigation />

      <main className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 pt-32 md:pt-40 pb-24 md:pb-32">
        {/* Asymmetric editorial contact layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-[#a1a1aa] mb-4">Contact</p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[#f4f3ee]">
              Get in touch.
            </h1>
            <p className="mt-6 text-base md:text-lg leading-[1.68] text-[#a1a1aa] max-w-[40ch]">
              Reach out directly by email or phone for product conversations, feedback on Squad X or GroVize, or new opportunities.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10"
          >
            {contactDetails.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <Icon
                      size={18}
                      aria-hidden="true"
                      className="text-[#e5a93b] shrink-0 mt-1 sm:mt-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#a1a1aa] mb-1">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-base sm:text-lg font-medium text-[#f4f3ee] hover:text-[#e5a93b] transition-colors break-words"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-base sm:text-lg font-medium text-[#f4f3ee]">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>

                  {item.action === "copy" && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 self-start sm:self-center min-h-[40px] px-4 py-2 text-xs font-medium text-[#f4f3ee] border border-white/15 hover:border-[#e5a93b] hover:text-[#e5a93b] bg-[#0d131d]/70 transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check size={14} aria-hidden="true" className="text-[#e5a93b]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} aria-hidden="true" />
                          <span>Copy email</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Connect online */}
        <section
          aria-labelledby="online-heading"
          className="mt-20 md:mt-28 pt-14 border-t border-white/10"
        >
          <p
            id="online-heading"
            className="text-sm font-medium text-[#a1a1aa] mb-8"
          >
            Connect online
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-6">
            {socialLinks.map((social, idx) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -3 }}
                  className="group rounded-xl border border-white/10 bg-[#0d131d]/70 backdrop-blur-md p-6 flex flex-col justify-between gap-6 transition-all duration-200 hover:border-[#38bdf8]/45 hover:bg-[#101826]/85"
                >
                  <div className="flex items-center justify-between gap-3">
                    <Icon
                      size={20}
                      aria-hidden="true"
                      className="text-[#f4f3ee] group-hover:text-[#38bdf8] transition-colors"
                    />
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="text-[#a1a1aa] group-hover:text-[#f4f3ee] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="font-display text-lg font-medium text-[#f4f3ee]">
                      {social.label}
                    </p>
                    <p className="mt-1 text-xs text-[#a1a1aa] truncate">
                      {social.handle}
                    </p>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
