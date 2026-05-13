import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { SiGeeksforgeeks, SiHackerrank } from "react-icons/si";
import SectionHeading from "../components/SectionHeading";
import { SectionReveal } from "../utils/SectionReveal";
import { stagger, fadeUp } from "../utils/animations";
import { codingProfiles, personalInfo } from "../data";

const PLATFORM_ICONS = {
  GitHub:        FaGithub,
  GeeksforGeeks: SiGeeksforgeeks,
  HackerRank:    SiHackerrank,
};

/* ─── Animated counter hook ──────────────────────────────── */
function useCounter(target, duration = 1200, inView = false) {
  const [count, setCount] = useState(0);
  const num = parseInt(String(target).replace(/\D/g, ""), 10);
  const suffix = String(target).replace(/[\d]/g, "");

  useEffect(() => {
    if (!inView || isNaN(num)) return;
    let start = 0;
    const step = Math.ceil(num / (duration / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, num);
      setCount(start);
      if (start >= num) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, num, duration]);

  return isNaN(num) ? target : `${count}${suffix}`;
}

/* ─── GFG live fetch ──────────────────────────────────────── */
function useGFGStats(username) {
  const [data, setData]     = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    if (!username) return;
    const controller = new AbortController();
    fetch(`https://geeks-for-geeks-stats-api.vercel.app/?raw=y&userName=${username}`, {
      signal: controller.signal,
    })
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then((json) => {
        if (json?.info) {
          setData({
            solved: json.info.totalProblemsSolved ?? "324",
            score:  json.info.codingScore          ?? "790",
            streak: json.info.currentStreak        ?? "12",
          });
          setStatus("ok");
        } else {
          setStatus("error");
        }
      })
      .catch((err) => { if (err.name !== "AbortError") setStatus("error"); });
    return () => controller.abort();
  }, [username]);

  return { data, status };
}

/* ─── Single stat cell with animated counter ─────────────── */
function StatCell({ value, label, accent, loading, inView }) {
  const displayed = useCounter(value, 1000, inView && !loading);

  return (
    <motion.div
      className="rounded-xl p-2.5 text-center"
      style={{
        background: "rgba(255,255,255,0.06)",
        border: `1px solid ${accent}28`,
      }}
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
    >
      {loading ? (
        <div className="h-5 w-10 mx-auto rounded animate-pulse mb-1"
          style={{ background: "rgba(255,255,255,0.12)" }} />
      ) : (
        <p className="font-extrabold text-sm leading-none mb-1" style={{ color: accent }}>
          {displayed}
        </p>
      )}
      <p className="text-[10px] leading-tight" style={{ color: "#94A3B8" }}>{label}</p>
    </motion.div>
  );
}

/* ─── GFG card — 5 real stats ─────────────────────────────── */
function GFGCard({ profile }) {
  const { data, status } = useGFGStats(profile.username);
  const loading = status === "loading";
  const cardRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.2 });
    if (cardRef.current) obs.observe(cardRef.current);
    return () => obs.disconnect();
  }, []);

  // Merge live data over the real fallback stats
  const stats = data
    ? [
        { label: "Problems Solved", value: String(data.solved) },
        { label: "Coding Score",    value: String(data.score)  },
        { label: "Institute Rank",  value: "#48"               },
        { label: "Longest Streak",  value: `${data.streak}d`   },
        { label: "POTDs Solved",    value: "55"                },
      ]
    : profile.stats;

  return (
    <motion.div
      ref={cardRef}
      variants={fadeUp}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="relative overflow-hidden rounded-2xl flex flex-col gap-4 p-6 group"
      style={{
        background: "rgba(15,23,42,0.82)",
        border: `1px solid ${profile.accent}30`,
        boxShadow: `0 8px 40px rgba(0,0,0,0.50), 0 0 0 1px ${profile.accent}15`,
        backdropFilter: "blur(20px)",
      }}
    >
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl"
        style={{ background: `linear-gradient(90deg, ${profile.accent}, ${profile.accent}55)` }} />

      {/* Hover glow */}
      <div aria-hidden="true"
        className="absolute -top-10 -right-10 w-36 h-36 rounded-full blur-3xl opacity-0 group-hover:opacity-25 transition-opacity duration-500 pointer-events-none"
        style={{ background: profile.accent }} />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${profile.color} text-white shadow-lg`}>
            <SiGeeksforgeeks size={20} />
          </div>
          <div className="text-left">
            <h3 className="font-bold text-sm" style={{ color: "#F8FAFC" }}>{profile.platform}</h3>
            <p className="text-xs" style={{ color: "#94A3B8" }}>@{profile.username}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Live indicator */}
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px]" style={{ color: "#6EE7B7" }}>
              {loading ? "Fetching…" : "Live"}
            </span>
          </div>
          <a href={profile.url} target="_blank" rel="noopener noreferrer"
            aria-label="Visit GeeksforGeeks profile"
            className="p-2 rounded-lg transition-colors"
            style={{ background: "rgba(255,255,255,0.06)", color: "#94A3B8" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = profile.accent; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#94A3B8"; }}>
            <FaExternalLinkAlt size={11} />
          </a>
        </div>
      </div>

      {/* 5-stat grid */}
      <div className="grid grid-cols-3 gap-2">
        {stats.slice(0, 3).map((stat) => (
          <StatCell key={stat.label} value={stat.value} label={stat.label}
            accent={profile.accent} loading={loading} inView={inView} />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        {stats.slice(3).map((stat) => (
          <StatCell key={stat.label} value={stat.value} label={stat.label}
            accent={profile.accent} loading={loading} inView={inView} />
        ))}
      </div>

      {/* CTA */}
      <a href={profile.url} target="_blank" rel="noopener noreferrer"
        className="mt-auto text-center py-2.5 rounded-xl text-xs font-semibold transition-all duration-200"
        style={{ border: `1px solid ${profile.accent}45`, color: profile.accent }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = `${profile.accent}18`;
          e.currentTarget.style.borderColor = `${profile.accent}70`;
          e.currentTarget.style.boxShadow = `0 0 16px ${profile.accent}25`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.borderColor = `${profile.accent}45`;
          e.currentTarget.style.boxShadow = "none";
        }}>
        View GFG Profile →
      </a>
    </motion.div>
  );
}

/* ─── Generic profile card ────────────────────────────────── */
function ProfileCard({ profile }) {
  const Icon = PLATFORM_ICONS[profile.platform] ?? FaGithub;
  const cardRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.2 });
    if (cardRef.current) obs.observe(cardRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.div
      ref={cardRef}
      variants={fadeUp}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="relative overflow-hidden rounded-2xl flex flex-col gap-5 p-6 group"
      style={{
        background: "rgba(15,23,42,0.82)",
        border: `1px solid ${profile.accent}28`,
        boxShadow: `0 8px 40px rgba(0,0,0,0.50), 0 0 0 1px ${profile.accent}12`,
        backdropFilter: "blur(20px)",
      }}
    >
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl"
        style={{ background: `linear-gradient(90deg, ${profile.accent}, ${profile.accent}44)` }} />

      {/* Hover glow */}
      <div aria-hidden="true"
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
        style={{ background: profile.accent }} />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${profile.color} text-white shadow-md`}>
            <Icon size={20} />
          </div>
          <div className="text-left">
            <h3 className="font-bold text-sm" style={{ color: "#F8FAFC" }}>{profile.platform}</h3>
            <p className="text-xs" style={{ color: "#94A3B8" }}>@{profile.username}</p>
          </div>
        </div>
        <a href={profile.url} target="_blank" rel="noopener noreferrer"
          aria-label={`Visit ${profile.platform} profile`}
          className="p-2 rounded-lg transition-colors"
          style={{ background: "rgba(255,255,255,0.06)", color: "#94A3B8" }}
          onMouseEnter={(e) => { e.currentTarget.style.color = profile.accent; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = "#94A3B8"; }}>
          <FaExternalLinkAlt size={11} />
        </a>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        {profile.stats.map((stat) => (
          <StatCell key={stat.label} value={stat.value} label={stat.label}
            accent={profile.accent} loading={false} inView={inView} />
        ))}
      </div>

      {/* CTA */}
      <a href={profile.url} target="_blank" rel="noopener noreferrer"
        className="mt-auto text-center py-2.5 rounded-xl text-xs font-semibold transition-all duration-200"
        style={{ border: `1px solid ${profile.accent}45`, color: profile.accent }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = `${profile.accent}18`;
          e.currentTarget.style.borderColor = `${profile.accent}70`;
          e.currentTarget.style.boxShadow = `0 0 16px ${profile.accent}25`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.borderColor = `${profile.accent}45`;
          e.currentTarget.style.boxShadow = "none";
        }}>
        View Profile →
      </a>
    </motion.div>
  );
}

/* ─── Section ─────────────────────────────────────────────── */
export default function CodingProfiles() {
  return (
    <section id="profiles" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionReveal>
        <SectionHeading
          eyebrow="Online Presence"
          title="Coding Profiles"
          subtitle="Consistent problem-solving across competitive programming platforms."
        />
      </SectionReveal>

      <motion.div
        className="grid sm:grid-cols-3 gap-6"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.06 }}
        variants={stagger(0.1)}
      >
        {codingProfiles.map((profile) =>
          profile.platform === "GeeksforGeeks" ? (
            <GFGCard key={profile.platform} profile={profile} />
          ) : (
            <ProfileCard key={profile.platform} profile={profile} />
          )
        )}
      </motion.div>

      {/* GitHub activity CTA */}
      <SectionReveal delay={0.22}>
        <div className="mt-10 rounded-2xl p-6 max-w-2xl mx-auto text-center"
          style={{
            background: "rgba(15,23,42,0.75)",
            border: "1px solid rgba(148,120,255,0.20)",
            backdropFilter: "blur(16px)",
          }}>
          <p className="text-sm mb-4 leading-relaxed" style={{ color: "#CBD5E1" }}>
            🟩 Check out my GitHub contribution graph for a live view of my coding activity and open-source work.
          </p>
          <motion.a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-accent text-white text-sm font-semibold shadow-lg transition-shadow duration-300"
            style={{ boxShadow: "0 4px 20px rgba(124,92,191,0.35)" }}
          >
            <FaGithub size={15} /> View GitHub Activity
          </motion.a>
        </div>
      </SectionReveal>
    </section>
  );
}
