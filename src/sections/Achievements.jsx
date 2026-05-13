import { motion } from "framer-motion";
import { HiTrophy, HiStar, HiShieldCheck } from "react-icons/hi2";
import { GiMedal } from "react-icons/gi";
import SectionHeading from "../components/SectionHeading";
import { SectionReveal } from "../utils/SectionReveal";
import { stagger, fadeUp } from "../utils/animations";
import { achievements } from "../data";

const ICON_MAP = { trophy: HiTrophy, medal: GiMedal, shield: HiShieldCheck, star: HiStar };

const COLOR_MAP = {
  trophy: { gradient: "from-yellow-400 to-amber-500",  glow: "rgba(251,191,36,0.25)" },
  medal:  { gradient: "from-orange-400 to-red-500",    glow: "rgba(249,115,22,0.22)" },
  shield: { gradient: "from-blue-400 to-cyan-500",     glow: "rgba(56,189,248,0.22)" },
  star:   { gradient: "from-violet-400 to-purple-500", glow: "rgba(167,139,250,0.22)" },
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionReveal>
        <SectionHeading
          eyebrow="Recognition"
          title="Achievements"
          subtitle="Recognition earned through dedication, leadership, and excellence."
        />
      </SectionReveal>

      <motion.div
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.08 }}
        variants={stagger(0.09)}
      >
        {achievements.map((a, i) => {
          const Icon = ICON_MAP[a.icon] ?? HiStar;
          const { gradient, glow } = COLOR_MAP[a.icon] ?? COLOR_MAP.star;
          return (
            <motion.div
              key={a.title}
              variants={fadeUp}
              whileHover={{ y: -7, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="glass p-6 text-center flex flex-col items-center gap-4 relative overflow-hidden group"
            >
              {/* Rank badge */}
              <span className="absolute top-3 right-3 w-6 h-6 rounded-full bg-gradient-accent text-white text-[10px] font-bold flex items-center justify-center">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Icon with glow */}
              <div
                className={`p-4 rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-lg transition-shadow duration-300`}
                style={{ boxShadow: `0 8px 24px ${glow}` }}
              >
                <Icon size={28} />
              </div>

              <h3 className="font-bold text-foreground-heading text-sm leading-snug px-1">{a.title}</h3>

              <span className="px-3 py-1 rounded-full text-xs font-semibold glass-subtle text-accent border border-accent/20">
                {a.desc}
              </span>

              {/* Hover glow overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 0%, ${glow} 0%, transparent 65%)` }}
              />
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
