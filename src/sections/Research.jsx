import { motion } from "framer-motion";
import { HiAcademicCap, HiLocationMarker, HiDocumentText, HiCalendar } from "react-icons/hi";
import SectionHeading from "../components/SectionHeading";
import { SectionReveal } from "../utils/SectionReveal";

const KEYWORDS = [
  "Adaptive Learning", "Eye Tracking", "ML Risk Scoring",
  "Educational Accessibility", "Dyslexia Detection", "AI in Education",
];

export default function Research() {
  return (
    <section id="research" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionReveal>
        <SectionHeading
          eyebrow="Academic Work"
          title="Research Publication"
          subtitle="Contributing to the academic community through AI-driven research."
        />
      </SectionReveal>

      <SectionReveal delay={0.12}>
        <motion.div
          className="max-w-4xl mx-auto glass p-8 sm:p-10 relative overflow-hidden"
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 280, damping: 22 }}
          style={{ boxShadow: "0 0 0 1px rgba(139,61,255,0.15), 0 20px 60px rgba(139,61,255,0.08)" }}
        >
          {/* Decorative orbs */}
          <div aria-hidden="true" className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-violet-500/8 blur-3xl pointer-events-none" />
          <div aria-hidden="true" className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-cyan-400/6 blur-3xl pointer-events-none" />

          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-accent rounded-t-2xl" />

          <div className="relative z-10 flex flex-col sm:flex-row items-start gap-6">
            {/* Icon */}
            <div className="p-4 rounded-2xl bg-gradient-accent text-white shadow-lg shadow-violet-500/25 shrink-0">
              <HiAcademicCap size={30} />
            </div>

            <div className="flex-1 text-left">
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gradient-accent text-white shadow-sm">
                  ✓ Accepted
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-semibold glass-subtle text-foreground-heading border border-accent/20">
                  Paper ID: 406
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-semibold glass-subtle text-foreground-heading border border-white/10">
                  Conference Paper
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-foreground-heading mb-3 leading-snug">
                AI-Driven Educational Accessibility Research
              </h3>

              <p className="text-foreground text-sm leading-relaxed mb-6 max-w-2xl">
                Research focused on leveraging artificial intelligence to make education more accessible
                and inclusive — particularly for learners with learning disabilities like dyslexia.
                The work explores adaptive learning systems, eye-tracking technology, and ML-based
                risk assessment to create personalised educational experiences at scale.
              </p>

              {/* Keywords */}
              <div className="flex flex-wrap gap-2 mb-6">
                {KEYWORDS.map((kw) => (
                  <span
                    key={kw}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-medium glass-subtle text-accent border border-accent/20"
                  >
                    {kw}
                  </span>
                ))}
              </div>

              {/* Meta row */}
              <div className="flex flex-wrap gap-5 text-sm">
                <div className="flex items-center gap-2 text-foreground">
                  <HiDocumentText className="text-accent shrink-0" size={16} />
                  <span className="font-semibold text-foreground-heading">ICTIS 2026</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <HiLocationMarker className="text-accent shrink-0" size={16} />
                  <span>Bangkok, Thailand</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <HiCalendar className="text-accent shrink-0" size={16} />
                  <span>2026</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </SectionReveal>
    </section>
  );
}
