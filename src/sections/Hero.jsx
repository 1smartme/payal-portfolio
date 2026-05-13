import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaDownload, FaArrowRight } from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import { SiGeeksforgeeks, SiHackerrank } from "react-icons/si";
import { RiBrainLine, RiCodeSSlashLine, RiStackLine } from "react-icons/ri";
import { personalInfo } from "../data";
import heroImg from "../assets/ps1.jpg";

const SOCIALS = [
  { Icon: FaGithub,        href: personalInfo.socials.github,     label: "GitHub" },
  { Icon: FaLinkedin,      href: personalInfo.socials.linkedin,   label: "LinkedIn" },
  { Icon: SiGeeksforgeeks, href: personalInfo.socials.gfg,        label: "GeeksforGeeks" },
  { Icon: SiHackerrank,    href: personalInfo.socials.hackerrank, label: "HackerRank" },
];

const STATS = [
  { value: "10+", label: "Projects" },
  { value: "1",   label: "Research Paper" },
  { value: "5+",  label: "Certifications" },
];

/* Badges placed at fixed clock positions — no overflow */
const BADGES = [
  { Icon: RiBrainLine,      label: "AI / ML",    pos: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",    delay: 0 },
  { Icon: RiCodeSSlashLine, label: "MERN Stack", pos: "bottom-4 -right-2 translate-x-1/4",                    delay: 0.3 },
  { Icon: RiStackLine,      label: "Full Stack", pos: "bottom-4 -left-2 -translate-x-1/4",                    delay: 0.6 },
];

function Orb({ className, style }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute rounded-full pointer-events-none blur-3xl ${className}`}
      style={style}
    />
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  const typingSequence = personalInfo.typingRoles.flatMap((r) => [r, 2200]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* ── Background layer ── */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ y: bgY }}
      >
        {/* Light-mode pastel blobs */}
        <Orb
          className="hero-orb-1 w-[min(480px,80vw)] h-[min(480px,80vw)] -top-24 -left-16"
          style={{ background: "radial-gradient(circle, rgba(196,167,255,0.30) 0%, transparent 68%)" }}
        />
        <Orb
          className="hero-orb-2 w-[min(380px,70vw)] h-[min(380px,70vw)] top-1/3 -right-16"
          style={{ background: "radial-gradient(circle, rgba(249,168,212,0.24) 0%, transparent 68%)" }}
        />
        <Orb
          className="hero-orb-3 w-[min(320px,60vw)] h-[min(320px,60vw)] bottom-0 left-1/3"
          style={{ background: "radial-gradient(circle, rgba(125,211,252,0.20) 0%, transparent 68%)" }}
        />

        {/* Dark-mode blobs — lavender + pink + sky, each distinct */}
        <Orb
          className="hero-orb-1 w-[min(520px,85vw)] h-[min(520px,85vw)] -top-28 -left-20 hidden dark:block"
          style={{ background: "radial-gradient(circle, rgba(120,60,220,0.32) 0%, transparent 65%)" }}
        />
        <Orb
          className="hero-orb-2 w-[min(400px,72vw)] h-[min(400px,72vw)] top-1/4 -right-20 hidden dark:block"
          style={{ background: "radial-gradient(circle, rgba(255,140,200,0.18) 0%, transparent 65%)" }}
        />
        <Orb
          className="hero-orb-4 w-[min(340px,65vw)] h-[min(340px,65vw)] bottom-10 left-1/4 hidden dark:block"
          style={{ background: "radial-gradient(circle, rgba(80,160,255,0.16) 0%, transparent 65%)" }}
        />

        {/* Dot grid — very subtle */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: "radial-gradient(circle, var(--accent) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
      </motion.div>

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-12">

          {/* LEFT — text */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left min-w-0">

            {/* Status pill */}
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-accent/25 mb-6"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-[11px] font-semibold tracking-widest uppercase text-foreground-heading">
                Open to Opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-extrabold leading-[1.08] tracking-tight mb-4 w-full"
              style={{ fontSize: "clamp(2.2rem, 5vw + 0.8rem, 4.2rem)" }}
            >
              <span className="text-foreground-heading">Hi, I'm </span>
              <span className="shimmer-text">Payal Shete</span>
            </motion.h1>

            {/* Typing role */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center gap-3 mb-5 min-h-[2.2rem]"
            >
              <span className="hidden sm:block w-7 h-[3px] rounded-full bg-gradient-accent shrink-0" />
              <TypeAnimation
                sequence={typingSequence}
                wrapper="span"
                speed={55}
                repeat={Infinity}
                className="text-base sm:text-lg md:text-xl font-semibold text-gradient-accent"
              />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-foreground text-sm sm:text-base leading-[1.8] max-w-lg mb-8"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
            >
              <motion.a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-accent shadow-lg shadow-purple-400/25 hover:shadow-purple-400/40 transition-shadow duration-300 cursor-pointer"
              >
                <HiMail size={15} />
                Get In Touch
                <FaArrowRight size={10} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
              </motion.a>

              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-accent border border-accent/35 glass hover:border-accent/60 transition-all duration-300 cursor-pointer"
              >
                <FaDownload size={12} />
                Resume
              </motion.a>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.52 }}
              className="flex items-center gap-2 justify-center lg:justify-start flex-wrap"
            >
              <span className="text-[11px] text-foreground/45 font-medium tracking-wider uppercase mr-1">
                Find me on
              </span>
              {SOCIALS.map(({ Icon, href, label }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.58 + i * 0.07 }}
                  whileHover={{ y: -3, scale: 1.14 }}
                  className="p-2.5 glass rounded-xl text-foreground hover:text-accent transition-colors duration-200"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — avatar */}
          <motion.div
            className="relative flex-shrink-0 flex flex-col items-center gap-5"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          >
            {/* Avatar cluster — fixed size, badges contained inside */}
            <div
              className="relative"
              style={{
                width:  "clamp(220px, 38vw, 300px)",
                height: "clamp(220px, 38vw, 300px)",
              }}
            >
              {/* Spinning rings — sized relative to container */}
              <div
                aria-hidden="true"
                className="absolute rounded-full border border-dashed border-accent/20 ring-spin"
                style={{ inset: "-12px" }}
              />
              <div
                aria-hidden="true"
                className="absolute rounded-full border border-dashed border-accent-2/15 ring-spin-rev"
                style={{ inset: "-26px" }}
              />

              {/* Glow halo */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background: "radial-gradient(circle, rgba(168,85,247,0.18) 0%, transparent 65%)",
                  transform: "scale(1.4)",
                }}
              />

              {/* Avatar frame */}
              <div
                className="relative w-full h-full rounded-full overflow-hidden avatar-pulse"
                style={{ padding: 3, background: "linear-gradient(135deg, #7c5cbf, #e879a0, #38bdf8)" }}
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-background">
                  <img
                    src={heroImg}
                    alt="Payal Shete — AI & Full Stack Developer"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Floating badges — positioned relative to container, no overflow */}
              {BADGES.map(({ Icon, label, pos, delay }) => (
                <motion.div
                  key={label}
                  aria-hidden="true"
                  className={`absolute ${pos} flex items-center gap-1.5 px-2.5 py-1.5 rounded-full glass border border-white/25 shadow-md select-none z-10`}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
                  transition={{
                    opacity: { delay, duration: 0.4 },
                    scale:   { delay, duration: 0.4 },
                    y: { delay, duration: 3.5, repeat: Infinity, ease: "easeInOut" },
                  }}
                >
                  <Icon size={11} className="text-accent shrink-0" />
                  <span className="text-[10px] font-semibold text-foreground-heading whitespace-nowrap">{label}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.55 }}
              className="glass rounded-2xl px-5 py-3.5 w-full shadow-lg shadow-purple-400/10"
              style={{ maxWidth: "clamp(220px, 38vw, 300px)" }}
            >
              <div className="grid grid-cols-3 divide-x divide-border">
                {STATS.map(({ value, label }) => (
                  <div key={label} className="flex flex-col items-center px-2 first:pl-0 last:pr-0">
                    <span className="font-extrabold text-foreground-heading text-lg leading-none mb-0.5">
                      {value}
                    </span>
                    <span className="text-[9px] text-foreground/60 text-center leading-tight">{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[9px] tracking-[0.2em] uppercase text-foreground/35 font-medium">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-accent/50 to-transparent" />
      </motion.div>
    </section>
  );
}
