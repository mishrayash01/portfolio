import { Link, useLocation } from "react-router";
import { motion } from "framer-motion";
import { SITE_CONSTANTS } from "@/data/siteConstants";

const links = [
  { name: "Home", path: "/" },
  { name: "Journey", path: "/experience" },
  { name: "Projects", path: "/projects" },
  { name: "Artifacts", path: "/artifacts" },
  { name: "Contact", path: "/contact" },
];

export default function BottomNav() {
  const { pathname } = useLocation();

  return (
    <footer className="print:hidden relative z-10 w-full mt-auto bg-[#070a0f]/85 backdrop-blur-md border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-7 gap-y-3">
          {links.map((link) => {
            const isActive =
              pathname === link.path ||
              (link.path !== "/" && pathname.startsWith(link.path));

            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative py-1 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? "text-[#f4f3ee]"
                    : "text-[#a1a1aa] hover:text-[#f4f3ee]"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="footerNavUnderline"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#e5a93b]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#a1a1aa]">
          <a
            href={SITE_CONSTANTS.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
          >
            GitHub
          </a>
          <a
            href={SITE_CONSTANTS.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f4f3ee] transition-colors whitespace-nowrap"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${SITE_CONSTANTS.email}`}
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
          <span aria-hidden="true" className="text-white/20 hidden sm:inline">
            ·
          </span>
          <span className="text-xs text-[#a1a1aa]/80 whitespace-nowrap">
            © {new Date().getFullYear()} {SITE_CONSTANTS.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
