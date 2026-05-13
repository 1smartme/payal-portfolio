import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { SectionReveal } from "../utils/SectionReveal";
import { stagger, fadeUp } from "../utils/animations";
import { skills } from "../data";

/* New Gen-Z palette — no pure violet overload */
const CATEGORY_META = {
  Frontend:   { gradient: "from-[#7dd3fc] to-[#818cf8]", glow: "rgba(125,211,252,0.18)", icon: "⚛️" },
  Backend:    { gradient: "from-[#a78bfa] to-[#7c5cbf]", glow: "rgba(167,139,250,0.18)", icon: "⚙️" },
  Databases:  { gradient: "from-[#fbbf24] to-[#f97316]", glow: "rgba(251,191,36,0.16)",  icon: "🗄️" },
  "AI / ML":  { gradient: "from-[#f9a8d4] to-[#e879a0]", glow: "rgba(249,168,212,0.18)", icon: "🧠" },
  Tools:      { gradient: "from-[#6ee7b7] to-[#34d399]", glow: "rgba(110,231,183,0.18)", icon: "🛠️" },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionReveal>
        <SectionHeading
          eyebrow="Tech Stack"
          title="Skills & Technologies"
          subtitle="A curated stack of tools I use to build intelligent, scalable applications."
        />
      </SectionReveal>

      <motion.div
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.06 }}
        variants={stagger(0.07)}
      >
        {skills.map((group) => {
          const meta = CATEGORY_META[group.category] ?? CATEGORY_META.Tools;
          return (
            <motion.div
              key={group.category}
              variants={fadeUp}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="glass p-6 flex flex-col gap-5 group relative overflow-hidden"
            >
              {/* Hover glow */}
              <div
                aria-hidden="true"
                className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: meta.glow }}
              />

              {/* Header */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${meta.gradient} flex items-center justify-center text-base shadow-md shrink-0`}
                >
                  {meta.icon}
                </div>
                <div>
                  <h3 className="font-bold text-foreground-heading text-sm">{group.category}</h3>
                  <p className="text-foreground text-xs">{group.items.length} technologies</p>
                </div>
              </div>

              {/* Animated fill bar */}
              <div className="h-[3px] w-full bg-border overflow-hidden rounded-full">
                <motion.div
                  className={`h-full bg-gradient-to-r ${meta.gradient} rounded-full`}
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
                />
              </div>

              {/* Skill pills */}
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.07, y: -1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="skill-pill px-3 py-1.5 rounded-lg text-xs font-medium glass-subtle text-foreground-heading border border-accent/12 hover:border-accent/35 hover:text-accent transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
