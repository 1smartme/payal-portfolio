import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { HiMoon, HiSun } from "react-icons/hi2";
import { useScrollProgress } from "../hooks/useScrollProgress";

const NAV_LINKS = [
  { label: "About",          href: "#about" },
  { label: "Skills",         href: "#skills" },
  { label: "Projects",       href: "#projects" },
  { label: "Research",       href: "#research" },
  { label: "Achievements",   href: "#achievements" },
  { label: "Certifications", href: "#certifications" },
  { label: "Profiles",       href: "#profiles" },
  { label: "Contact",        href: "#contact" },
];

const SECTION_IDS = NAV_LINKS.map((l) => l.href.slice(1));

export default function Navbar({ dark, toggleTheme }) {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]   = useState("");
  const progress = useScrollProgress();
  const mobileMenuRef = useRef(null);

  /* Scrolled state */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Active section via IntersectionObserver */
  useEffect(() => {
    const observers = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  /* Close mobile menu on Escape */
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const handleNav = (href) => {
    setOpen(false);
    const id = href.slice(1);
    const el = document.getElementById(id) ?? document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Scroll progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[2px] z-[100] bg-gradient-accent"
        style={{ width: `${progress}%`, transition: "width 80ms linear" }}
      />

      <motion.nav
        role="navigation"
        aria-label="Main navigation"
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass scrolled-nav shadow-portfolio border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <button
              onClick={() => handleNav("#hero")}
              className="text-lg font-extrabold tracking-tight cursor-pointer focus-visible:outline-none"
              aria-label="Go to top"
            >
              <span className="text-gradient-accent">Payal</span>
              <span className="text-foreground-heading">.</span>
            </button>

            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-0.5" role="list">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.href.slice(1);
                return (
                  <button
                    key={link.href}
                    role="listitem"
                    onClick={() => handleNav(link.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative px-3 py-1.5 text-sm rounded-lg transition-all duration-200 cursor-pointer font-medium ${
                      isActive
                        ? "text-accent"
                        : "text-foreground hover:text-foreground-heading hover:bg-accent-soft"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] rounded-full bg-accent"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right controls */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-foreground hover:text-accent hover:bg-accent-soft transition-all duration-200 cursor-pointer"
                aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              >
                {dark ? <HiSun size={19} /> : <HiMoon size={19} />}
              </button>

              <button
                onClick={() => setOpen((o) => !o)}
                className="lg:hidden p-2 rounded-lg text-foreground hover:text-accent hover:bg-accent-soft transition-all duration-200 cursor-pointer"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                {open ? <HiX size={21} /> : <HiMenu size={21} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              ref={mobileMenuRef}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden border-t border-white/10"
              style={{ background: "rgba(15,16,23,0.92)", backdropFilter: "blur(20px)" }}
            >
              <nav className="px-4 py-3 flex flex-col gap-0.5">
                {NAV_LINKS.map((link) => {
                  const isActive = active === link.href.slice(1);
                  return (
                    <button
                      key={link.href}
                      onClick={() => handleNav(link.href)}
                      aria-current={isActive ? "location" : undefined}
                      className={`text-left px-4 py-2.5 text-sm rounded-xl transition-all duration-200 cursor-pointer font-medium ${
                        isActive
                          ? "text-accent bg-accent-soft"
                          : "text-foreground hover:text-foreground-heading hover:bg-white/5"
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
