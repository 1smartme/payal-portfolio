import { motion } from "framer-motion";

/**
 * @param {string}  title    - Main heading text
 * @param {string}  [subtitle] - Supporting paragraph
 * @param {string}  [eyebrow]  - Small ALL-CAPS label above the title
 */
export default function SectionHeading({ title, subtitle, eyebrow }) {
  return (
    <div className="text-center mb-14">
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] uppercase text-accent mb-3"
        >
          <span className="w-4 h-px bg-accent inline-block" />
          {eyebrow}
          <span className="w-4 h-px bg-accent inline-block" />
        </motion.p>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: eyebrow ? 0.08 : 0 }}
        className="text-3xl sm:text-4xl font-extrabold text-foreground-heading tracking-tight mb-3"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="text-foreground text-base max-w-lg mx-auto leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}

      {/* Animated accent underline */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
        className="mt-5 mx-auto h-[3px] w-16 rounded-full bg-gradient-accent origin-center"
      />
    </div>
  );
}
