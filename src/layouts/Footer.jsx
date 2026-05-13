import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";
import { SiGeeksforgeeks, SiHackerrank } from "react-icons/si";
import { HiMail } from "react-icons/hi";
import { personalInfo } from "../data";

const SOCIALS = [
  { Icon: FaGithub,       href: personalInfo.socials.github,     label: "GitHub" },
  { Icon: FaLinkedin,     href: personalInfo.socials.linkedin,   label: "LinkedIn" },
  { Icon: SiGeeksforgeeks,href: personalInfo.socials.gfg,        label: "GeeksforGeeks" },
  { Icon: SiHackerrank,   href: personalInfo.socials.hackerrank, label: "HackerRank" },
];

const QUICK_LINKS = [
  { label: "About",    href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Contact",  href: "#contact" },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative mt-20 overflow-hidden">
      {/* Gradient top border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-48 rounded-full blur-3xl opacity-[0.06] pointer-events-none"
        style={{ background: "radial-gradient(circle, #8b3dff, transparent 70%)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-3 gap-10 mb-12">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <p className="text-gradient-accent font-extrabold text-xl tracking-tight">
              Payal Shete
            </p>
            <p className="text-foreground text-sm leading-relaxed max-w-xs">
              AI &amp; Full Stack Developer building intelligent, scalable, and impactful digital solutions.
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 text-sm text-foreground hover:text-accent transition-colors duration-200"
            >
              <HiMail size={15} className="text-accent" />
              {personalInfo.email}
            </a>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-foreground-heading mb-4">
              Quick Links
            </p>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <button
                    onClick={() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })}
                    className="text-sm text-foreground hover:text-accent transition-colors duration-200 cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-foreground-heading mb-4">
              Connect
            </p>
            <div className="flex flex-wrap gap-2.5">
              {SOCIALS.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="p-2.5 glass rounded-xl text-foreground hover:text-accent transition-colors duration-200"
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
          <p className="text-foreground text-xs opacity-50">
            © {new Date().getFullYear()} Payal Shete. Built with React, Tailwind CSS &amp; Framer Motion.
          </p>

          {/* Back to top */}
          <motion.button
            onClick={scrollTop}
            whileHover={{ y: -2, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass text-sm font-medium text-foreground hover:text-accent transition-colors duration-200 cursor-pointer"
            aria-label="Back to top"
          >
            <FaArrowUp size={12} /> Back to top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
