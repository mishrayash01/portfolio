import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Journey", path: "/experience" },
  { name: "Projects", path: "/projects" },
  { name: "Artifacts", path: "/artifacts" },
  { name: "Contact", path: "/contact" },
];

export default function Navigation() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`print:hidden fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "bg-[#070a0f]/90 backdrop-blur-md border-b border-white/10"
          : "bg-gradient-to-b from-[#070a0f]/75 to-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          to="/"
          className="font-display text-lg font-semibold tracking-tight text-[#f4f3ee] hover:text-[#e5a93b] transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          Yash Mishra
        </Link>

        {/* Zone 2: Concise single-line nav links with gliding active underline */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive =
              pathname === item.path ||
              (item.path !== "/" && pathname.startsWith(item.path));

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? "text-[#f4f3ee]"
                    : "text-[#a1a1aa] hover:text-[#f4f3ee]"
                }`}
              >
                {item.name}
                {isActive && (
                  <motion.span
                    layoutId="topNavUnderline"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#e5a93b]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Get in touch
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#f4f3ee] border border-white/15 bg-[#070a0f]/70 hover:border-white/30 transition-colors"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-white/10 bg-[#070a0f] px-6 py-5"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive =
                pathname === item.path ||
                (item.path !== "/" && pathname.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`py-3 text-base font-medium border-b border-white/10 last:border-b-0 transition-colors ${
                    isActive ? "text-[#e5a93b]" : "text-[#f4f3ee]/85"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="mt-4 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors"
            >
              Get in touch
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
