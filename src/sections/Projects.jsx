import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub, FaExternalLinkAlt, FaTimes, FaArrowRight,
} from "react-icons/fa";
import {
  HiLightningBolt, HiSparkles, HiChip,
} from "react-icons/hi";
import { RiRocketLine } from "react-icons/ri";
import SectionHeading from "../components/SectionHeading";
import { SectionReveal } from "../utils/SectionReveal";
import { stagger, fadeUp } from "../utils/animations";
import { projects } from "../data";

/* ─── helpers ─────────────────────────────────────────────── */
const TABS = ["Overview", "Architecture", "Challenges", "Future"];

const tabIcons = {
  Overview:     <HiSparkles size={13} />,
  Architecture: <HiChip size={13} />,
  Challenges:   <HiLightningBolt size={13} />,
  Future:       <RiRocketLine size={13} />,
};

/* ─── TechBadge ───────────────────────────────────────────── */
function TechBadge({ label, accentSolid }) {
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold glass-subtle border transition-all duration-200 hover:scale-105 cursor-default"
      style={{ borderColor: `${accentSolid}40`, color: accentSolid }}
    >
      {label}
    </span>
  );
}

/* ─── ArchitectureTimeline ────────────────────────────────── */
function ArchitectureTimeline({ steps, accentSolid }) {
  return (
    <ol className="relative space-y-0">
      {steps.map((s, i) => (
        <motion.li
          key={s.step}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.07, duration: 0.4 }}
          className="flex gap-4 pb-6 last:pb-0"
        >
          {/* spine */}
          <div className="flex flex-col items-center shrink-0">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0 shadow-lg"
              style={{ background: `linear-gradient(135deg, ${accentSolid}, ${accentSolid}99)` }}
            >
              {s.step}
            </div>
            {i < steps.length - 1 && (
              <div className="w-px flex-1 mt-1" style={{ background: `${accentSolid}30` }} />
            )}
          </div>
          {/* content */}
          <div className="pt-1 pb-2">
            <p className="text-sm font-semibold text-foreground-heading mb-0.5">{s.title}</p>
            <p className="text-xs text-foreground leading-relaxed">{s.desc}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

/* ─── ProjectModal ────────────────────────────────────────── */
function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState("Overview");

  // close on Escape
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const visibleTabs = TABS.filter((t) => {
    if (t === "Challenges") return project.challenges.length > 0;
    if (t === "Future")     return project.future.length > 0;
    if (t === "Architecture") return project.architecture?.length > 0;
    return true;
  });

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
    >
      {/* backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* panel */}
      <motion.div
        className="relative z-10 w-full sm:max-w-2xl max-h-[92dvh] sm:max-h-[88vh] flex flex-col glass rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl"
        style={{ boxShadow: `0 0 0 1px ${project.accentSolid}25, 0 32px 80px rgba(0,0,0,0.45)` }}
        initial={{ y: 60, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 340, damping: 30 }}
      >
        {/* modal header */}
        <div
          className="relative px-6 pt-6 pb-5 shrink-0"
          style={{ background: `linear-gradient(135deg, ${project.accentSolid}18, ${project.accentSolid}06)` }}
        >
          {/* gradient accent line */}
          <div
            className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl"
            style={{ background: `linear-gradient(90deg, ${project.accentSolid}, ${project.accentSolid}44)` }}
          />

          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white"
                  style={{ background: project.accentSolid }}
                >
                  {project.category}
                </span>
                {project.featured && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-accent text-white">
                    Featured
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold text-foreground-heading leading-snug">{project.title}</h3>
            </div>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-xl glass-subtle text-foreground hover:text-accent transition-colors shrink-0 cursor-pointer"
            >
              <FaTimes size={15} />
            </button>
          </div>

          {/* tabs */}
          <div className="flex gap-1 mt-4 overflow-x-auto pb-0.5 scrollbar-none">
            {visibleTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  activeTab === tab
                    ? "text-white shadow-md"
                    : "text-foreground hover:text-foreground-heading glass-subtle"
                }`}
                style={activeTab === tab ? { background: project.accentSolid } : {}}
              >
                {tabIcons[tab]}
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* modal body — scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {/* ── Overview ── */}
              {activeTab === "Overview" && (
                <div className="space-y-5">
                  <p className="text-foreground text-sm leading-relaxed">{project.longDescription}</p>

                  <div>
                    <p className="text-xs font-semibold text-foreground-heading uppercase tracking-wider mb-3">
                      Key Features
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {project.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs text-foreground">
                          <span
                            className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center text-white shrink-0 text-[9px] font-bold"
                            style={{ background: project.accentSolid }}
                          >
                            ✓
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-foreground-heading uppercase tracking-wider mb-3">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <TechBadge key={t} label={t} accentSolid={project.accentSolid} />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ── Architecture ── */}
              {activeTab === "Architecture" && project.architecture?.length > 0 && (
                <ArchitectureTimeline steps={project.architecture} accentSolid={project.accentSolid} />
              )}

              {/* ── Challenges ── */}
              {activeTab === "Challenges" && (
                <ul className="space-y-3">
                  {project.challenges.map((c, i) => (
                    <motion.li
                      key={c}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className="flex gap-3 p-3 rounded-xl glass-subtle"
                    >
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0 mt-0.5"
                        style={{ background: project.accentSolid }}
                      >
                        {i + 1}
                      </span>
                      <p className="text-sm text-foreground leading-relaxed">{c}</p>
                    </motion.li>
                  ))}
                </ul>
              )}

              {/* ── Future ── */}
              {activeTab === "Future" && (
                <ul className="space-y-3">
                  {project.future.map((f, i) => (
                    <motion.li
                      key={f}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className="flex gap-3 p-3 rounded-xl glass-subtle"
                    >
                      <RiRocketLine
                        size={16}
                        className="shrink-0 mt-0.5"
                        style={{ color: project.accentSolid }}
                      />
                      <p className="text-sm text-foreground leading-relaxed">{f}</p>
                    </motion.li>
                  ))}
                </ul>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* modal footer */}
        <div className="px-6 py-4 border-t border-white/10 shrink-0 flex items-center justify-between gap-3">
          <span className="text-xs text-foreground/50">View full source on GitHub</span>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{ background: project.accentSolid, boxShadow: `0 4px 14px ${project.accentSolid}40` }}
          >
            <FaGithub size={13} /> Open on GitHub
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── HeroProject (featured full-width card) ──────────────── */
function HeroProject({ project, onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="relative overflow-hidden glass rounded-2xl p-0 group"
      style={{ boxShadow: `0 0 0 1px ${project.accentSolid}20, 0 20px 60px ${project.accentSolid}12` }}
    >
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none transition-opacity duration-500 group-hover:opacity-30"
        style={{ background: project.accentSolid }}
      />

      {/* top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px]"
        style={{ background: `linear-gradient(90deg, ${project.accentSolid}, ${project.accentSolid}33)` }}
      />

      <div className="relative z-10 p-7 sm:p-8 grid lg:grid-cols-[1fr_auto] gap-8 items-start">
        {/* left */}
        <div className="flex flex-col gap-5">
          {/* badges row */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white"
              style={{ background: `linear-gradient(135deg, ${project.accentSolid}, ${project.accentSolid}bb)` }}
            >
              ★ Hero Project
            </span>
            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-gradient-accent text-white">
              Featured
            </span>
            <span className="px-3 py-1 rounded-full text-[10px] font-semibold glass-subtle text-foreground-heading border border-white/10">
              {project.category}
            </span>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-foreground-heading leading-snug mb-3">
              {project.title}
            </h3>
            <p className="text-foreground text-sm leading-relaxed max-w-xl">
              {project.longDescription}
            </p>
          </div>

          {/* tech badges */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <TechBadge key={t} label={t} accentSolid={project.accentSolid} />
            ))}
          </div>

          {/* feature pills */}
          <div className="flex flex-wrap gap-2">
            {project.features.map((f) => (
              <span
                key={f}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] text-foreground glass-subtle border border-white/10"
              >
                <span
                  className="w-3.5 h-3.5 rounded-full flex items-center justify-center text-white text-[8px] font-bold shrink-0"
                  style={{ background: project.accentSolid }}
                >
                  ✓
                </span>
                {f}
              </span>
            ))}
          </div>

          {/* CTA row */}
          <div className="flex flex-wrap gap-3 pt-1">
            <motion.button
              onClick={() => onOpen(project)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer transition-shadow duration-300 hover:shadow-xl"
              style={{
                background: project.accentSolid,
                boxShadow: `0 4px 18px ${project.accentSolid}40`,
              }}
            >
              View Details <FaArrowRight size={11} />
            </motion.button>
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold glass-subtle border border-white/15 text-foreground-heading hover:text-accent transition-colors duration-200"
            >
              <FaGithub size={14} /> GitHub
            </motion.a>
          </div>
        </div>

        {/* right — inline architecture preview */}
        <div className="hidden lg:block w-72 shrink-0">
          <p
            className="text-[10px] font-bold uppercase tracking-widest mb-4"
            style={{ color: project.accentSolid }}
          >
            Architecture
          </p>
          <ol className="space-y-3">
            {project.architecture.slice(0, 4).map((s, i) => (
              <motion.li
                key={s.step}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="flex gap-3 items-start"
              >
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white shrink-0 mt-0.5"
                  style={{ background: project.accentSolid }}
                >
                  {s.step}
                </span>
                <div>
                  <p className="text-xs font-semibold text-foreground-heading">{s.title}</p>
                  <p className="text-[11px] text-foreground leading-relaxed mt-0.5 line-clamp-2">{s.desc}</p>
                </div>
              </motion.li>
            ))}
          </ol>
          <button
            onClick={() => onOpen(project)}
            className="mt-4 text-[11px] font-semibold cursor-pointer hover:underline transition-colors"
            style={{ color: project.accentSolid }}
          >
            See full architecture →
          </button>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── ProjectCard (compact grid card) ────────────────────── */
function ProjectCard({ project, onOpen, index }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="relative overflow-hidden glass rounded-2xl flex flex-col group cursor-pointer"
      style={{ boxShadow: `0 0 0 1px ${project.accentSolid}18` }}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.title} details`}
      onKeyDown={(e) => e.key === "Enter" && onOpen(project)}
    >
      {/* top accent bar */}
      <div
        className="h-[3px] w-full shrink-0"
        style={{ background: `linear-gradient(90deg, ${project.accentSolid}, ${project.accentSolid}33)` }}
      />

      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-0 group-hover:opacity-15 transition-opacity duration-500 pointer-events-none"
        style={{ background: project.accentSolid }}
      />

      <div className="relative z-10 p-6 flex flex-col gap-4 flex-1">
        {/* header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <span
              className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white mb-2"
              style={{ background: project.accentSolid }}
            >
              {project.category}
            </span>
            <h3 className="font-bold text-foreground-heading text-base leading-snug">{project.title}</h3>
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            onClick={(e) => e.stopPropagation()}
            className="p-2 glass-subtle rounded-xl text-foreground hover:text-accent transition-colors shrink-0"
          >
            <FaGithub size={16} />
          </a>
        </div>

        <p className="text-foreground text-sm leading-relaxed line-clamp-3">{project.description}</p>

        {/* tech badges */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <TechBadge key={t} label={t} accentSolid={project.accentSolid} />
          ))}
        </div>

        {/* feature pills */}
        <div className="flex flex-wrap gap-1.5">
          {project.features.slice(0, 3).map((f) => (
            <span key={f} className="px-2 py-0.5 rounded-md text-[11px] text-foreground glass-subtle border border-white/10">
              ✓ {f}
            </span>
          ))}
          {project.features.length > 3 && (
            <span className="px-2 py-0.5 rounded-md text-[11px] text-foreground/50 glass-subtle border border-white/10">
              +{project.features.length - 3} more
            </span>
          )}
        </div>

        {/* footer */}
        <div className="mt-auto pt-3 border-t border-white/8 flex items-center justify-between">
          <span
            className="text-xs font-semibold flex items-center gap-1.5 group-hover:gap-2.5 transition-all duration-200"
            style={{ color: project.accentSolid }}
          >
            View Details <FaArrowRight size={10} />
          </span>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1 text-[11px] text-foreground/50 hover:text-accent transition-colors"
          >
            <FaExternalLinkAlt size={9} /> GitHub
          </a>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Projects section ────────────────────────────────────── */
export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  const openModal  = useCallback((p) => setActiveProject(p), []);
  const closeModal = useCallback(() => setActiveProject(null), []);

  const heroProject    = projects.find((p) => p.id === 1);
  const gridProjects   = projects.filter((p) => p.id !== 1);

  return (
    <>
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionReveal>
          <SectionHeading
            title="Projects"
            subtitle="Real-world applications built with passion, precision, and purpose."
          />
        </SectionReveal>

        {/* ── Hero project ── */}
        <div className="mb-8">
          <HeroProject project={heroProject} onOpen={openModal} />
        </div>

        {/* ── Grid projects ── */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          variants={stagger(0.1)}
        >
          {gridProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} onOpen={openModal} index={i} />
          ))}
        </motion.div>
      </section>

      {/* ── Modal portal ── */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal project={activeProject} onClose={closeModal} />
        )}
      </AnimatePresence>
    </>
  );
}
