import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { SectionReveal } from "../utils/SectionReveal";
import { stagger, fadeUp } from "../utils/animations";

const HOBBIES = ["🌱 Gardening", "🥾 Trekking", "✈️ Traveling", "🎨 Painting", "📺 Tech Videos"];

const HIGHLIGHTS = [
  {
    gradient: "from-[#a78bfa] to-[#7c5cbf]",
    glow: "rgba(167,139,250,0.20)",
    icon: "🤖",
    title: "AI Enthusiast",
    desc: "Passionate about building intelligent systems that solve real-world problems at scale.",
  },
  {
    gradient: "from-[#f9a8d4] to-[#e879a0]",
    glow: "rgba(249,168,212,0.20)",
    icon: "🎓",
    title: "Research-Driven",
    desc: "Research paper accepted at ICTIS 2026 on AI-driven educational accessibility.",
  },
  {
    gradient: "from-[#7dd3fc] to-[#38bdf8]",
    glow: "rgba(125,211,252,0.20)",
    icon: "🌍",
    title: "Impact-Focused",
    desc: "Dedicated to making education and technology accessible to every learner.",
  },
  {
    gradient: "from-[#6ee7b7] to-[#34d399]",
    glow: "rgba(110,231,183,0.20)",
    icon: "🏆",
    title: "Leader",
    desc: "IEEE Web Queen's Challenge 2025 winner and active committee executive.",
  },
];

/* Corrected, professional paragraph content */
const PARAGRAPHS = [
  <>
    I'm <span className="text-accent font-semibold">Payal Shete</span>, an AI &amp; Full Stack
    Developer passionate about building intelligent, scalable, and impactful digital solutions.
  </>,
  <>
    My journey into technology began with curiosity and a desire to solve real-world problems. I
    specialise in the <span className="text-accent font-semibold">MERN stack</span> and AI/ML,
    crafting solutions that create meaningful impact.
  </>,
  <>
    I developed an{" "}
    <span className="text-accent font-semibold">AI-powered Dyslexia Detection Platform</span> to
    support early detection in children using eye-tracking and machine learning, and a real-time{" "}
    <span className="text-accent font-semibold">Disaster Response System</span> to assist
    communities during critical situations.
  </>,
  <>
    I am a research-driven developer with a paper published at{" "}
    <span className="text-accent font-semibold">ICTIS 2026, Bangkok (Thailand)</span>, focused on
    AI-driven educational accessibility.
  </>,
  <>
    Beyond coding, I enjoy gardening, trekking, traveling, painting, and exploring emerging
    technologies. I believe continuous learning and creativity are essential for building impactful
    technology. My goal is to contribute to AI-powered systems that improve lives and create
    positive social impact.
  </>,
];

export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionReveal>
        <SectionHeading
          eyebrow="Who I Am"
          title="About Me"
          subtitle="A curious mind building the future, one line of code at a time."
        />
      </SectionReveal>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

        {/* Story */}
        <motion.div
          className="space-y-4 text-foreground leading-relaxed text-left"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          variants={stagger(0.09)}
        >
          {PARAGRAPHS.map((para, i) => (
            <motion.p key={i} variants={fadeUp} className="text-[0.96rem] sm:text-[0.98rem]">
              {para}
            </motion.p>
          ))}

          {/* Hobbies */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-2 pt-3">
            {HOBBIES.map((h) => (
              <span
                key={h}
                className="hobby-chip px-3 py-1.5 rounded-full text-sm glass text-foreground-heading border border-accent/12 hover:border-accent/30 hover:shadow-sm transition-all duration-200"
              >
                {h}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Highlight cards */}
        <motion.div
          className="grid grid-cols-2 gap-3 sm:gap-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          variants={stagger(0.09)}
        >
          {HIGHLIGHTS.map((h) => (
            <motion.div
              key={h.title}
              variants={fadeUp}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="glass p-4 sm:p-5 flex flex-col gap-3 text-left group relative overflow-hidden"
            >
              {/* Hover glow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                style={{ background: `radial-gradient(circle at 30% 20%, ${h.glow} 0%, transparent 65%)` }}
              />

              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${h.gradient} flex items-center justify-center text-lg shadow-md shrink-0`}
              >
                {h.icon}
              </div>
              <div>
                <h3 className="font-bold text-foreground-heading text-sm mb-1">{h.title}</h3>
                <p className="text-foreground text-xs leading-relaxed">{h.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
