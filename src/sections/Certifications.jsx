import { motion } from "framer-motion";
import { HiCheckBadge } from "react-icons/hi2";
import SectionHeading from "../components/SectionHeading";
import { SectionReveal } from "../utils/SectionReveal";
import { stagger, fadeUp } from "../utils/animations";
import { certifications } from "../data";

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionReveal>
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          subtitle="Validated expertise through industry-recognised credentials."
        />
      </SectionReveal>

      <motion.div
        className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={stagger(0.1)}
      >
        {certifications.map((cert) => (
          <motion.div
            key={cert.title}
            variants={fadeUp}
            whileHover={{ y: -7, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="glass p-6 text-center flex flex-col items-center gap-4 relative overflow-hidden group"
          >
            {/* Ribbon corner */}
            <div
              className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${cert.color} opacity-10 rounded-bl-3xl pointer-events-none`}
            />

            {/* Badge icon */}
            <div className={`p-4 rounded-2xl bg-gradient-to-br ${cert.color} text-white shadow-lg`}>
              <HiCheckBadge size={32} />
            </div>

            <div className="flex-1">
              <h3 className="font-bold text-foreground-heading text-sm mb-1.5 leading-snug">{cert.title}</h3>
              {/* Issuer with colour dot */}
              <div className="flex items-center justify-center gap-1.5">
                <span className={`w-2 h-2 rounded-full bg-gradient-to-br ${cert.color} shrink-0`} />
                <p className="text-foreground text-xs">{cert.issuer}</p>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-accent text-white shadow-sm">
              Certified ✓
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
