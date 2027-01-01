import { FormEvent, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Navigation from "@/react-app/components/Navigation";
import PageMeta from "@/react-app/components/PageMeta";
import { SITE_CONSTANTS } from "@/data/siteConstants";

const COOLDOWN_KEY = "contact_last_submit_ts";
const COOLDOWN_MS = 30_000;

export default function ContactPage() {
  const navigate = useNavigate();
  const mountedAtRef = useRef<number>(Date.now());

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONSTANTS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    // Honeypot spam trap — silently ignore automated submissions
    if (honeypot.trim().length > 0) {
      navigate("/thank-you");
      return;
    }

    // Timing guard — reject instant bot submissions (< 2s after page load)
    if (Date.now() - mountedAtRef.current < 2000) {
      setError("Please take a moment to finish your message before sending.");
      return;
    }

    // Cooldown rate limit via localStorage
    try {
      const lastTs = Number(window.localStorage.getItem(COOLDOWN_KEY) || "0");
      const remainingMs = COOLDOWN_MS - (Date.now() - lastTs);
      if (lastTs > 0 && remainingMs > 0) {
        const seconds = Math.ceil(remainingMs / 1000);
        setError(`Please wait ${seconds}s before sending another message.`);
        return;
      }
    } catch {
      // Ignore storage access errors in private browsing modes
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setError("Please enter your name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (cleanMessage.length < 10) {
      setError("Please write a short message (at least 10 characters).");
      return;
    }

    try {
      window.localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
    } catch {
      // Ignore storage errors
    }

    navigate("/thank-you", {
      state: {
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
      },
    });
  };

  const contactDetails = [
    {
      label: "Email",
      value: SITE_CONSTANTS.email,
      href: `mailto:${SITE_CONSTANTS.email}`,
      icon: Mail,
      action: "copy" as const,
    },
    {
      label: "Phone",
      value: SITE_CONSTANTS.phone,
      href: SITE_CONSTANTS.phoneHref,
      icon: Phone,
    },
    {
      label: "Location",
      value: SITE_CONSTANTS.locationWorkMode,
      href: null,
      icon: MapPin,
    },
  ];

  const socialLinks = [
    {
      label: "GitHub",
      handle: SITE_CONSTANTS.githubHandle,
      href: SITE_CONSTANTS.githubUrl,
      icon: Github,
    },
    {
      label: "LinkedIn",
      handle: SITE_CONSTANTS.linkedinHandle,
      href: SITE_CONSTANTS.linkedinUrl,
      icon: Linkedin,
    },
    {
      label: "Gmail",
      handle: SITE_CONSTANTS.email,
      href: `mailto:${SITE_CONSTANTS.email}`,
      icon: Mail,
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#070a0f] text-[#f4f3ee] overflow-x-hidden">
      <PageMeta
        title="Contact Yash Mishra — Product & Engineering"
        description="Reach out to Yash Mishra via email, phone, or the spam-protected message form for Squad X, GroVize, or product and engineering opportunities."
      />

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
              Reach out directly by email, phone, or the message form below for product conversations, feedback on Squad X or GroVize, or new opportunities.
            </p>

            {/* Direct details list */}
            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {contactDetails.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="py-5 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <Icon
                        size={17}
                        aria-hidden="true"
                        className="text-[#e5a93b] shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#a1a1aa]">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-sm sm:text-[15px] font-medium text-[#f4f3ee] hover:text-[#e5a93b] transition-colors break-words"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm sm:text-[15px] font-medium text-[#f4f3ee]">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>

                    {item.action === "copy" && (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium text-[#f4f3ee] border border-white/15 hover:border-[#e5a93b] hover:text-[#e5a93b] bg-[#0d131d]/70 transition-colors duration-150 whitespace-nowrap shrink-0"
                      >
                        {copied ? (
                          <>
                            <Check size={13} aria-hidden="true" className="text-[#e5a93b]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Spam-protected message form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-xl border border-white/10 bg-[#0d131d]/75 backdrop-blur-md p-6 sm:p-8 space-y-6"
          >
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#f4f3ee]">
                Send a message
              </h2>
              <p className="mt-1.5 text-sm text-[#a1a1aa]">
                Prepares a clean email draft directly in your browser — nothing stored on a server.
              </p>
            </div>

            {/* Honeypot anti-spam field (hidden from real visitors) */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="company-website">Company website</label>
              <input
                id="company-website"
                name="company_website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[#d4d4d8]"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="w-full h-11 px-3.5 rounded-lg border border-white/15 bg-[#070a0f]/80 text-sm text-[#f4f3ee] placeholder:text-[#8b8b96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a93b]/70 focus-visible:border-[#e5a93b] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-[#d4d4d8]"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full h-11 px-3.5 rounded-lg border border-white/15 bg-[#070a0f]/80 text-sm text-[#f4f3ee] placeholder:text-[#8b8b96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a93b]/70 focus-visible:border-[#e5a93b] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-[#d4d4d8]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about what you're building or what you'd like to discuss..."
                className="w-full p-3.5 rounded-lg border border-white/15 bg-[#070a0f]/80 text-sm text-[#f4f3ee] placeholder:text-[#8b8b96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a93b]/70 focus-visible:border-[#e5a93b] transition-colors resize-y min-h-[128px]"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="text-sm text-[#fca5a5] border border-[#ef4444]/30 bg-[#ef4444]/10 rounded-lg px-4 py-2.5"
              >
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <p className="text-xs text-[#a1a1aa]">
                Protected against automated spam. See the{" "}
                <Link
                  to="/privacy"
                  className="text-[#f4f3ee] underline underline-offset-4 hover:text-[#e5a93b] transition-colors"
                >
                  Privacy Policy
                </Link>
                .
              </p>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Continue</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </motion.form>
        </div>

        {/* Connect online */}
        <section
          aria-labelledby="online-heading"
          className="mt-20 md:mt-24 pt-14 border-t border-white/10"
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
