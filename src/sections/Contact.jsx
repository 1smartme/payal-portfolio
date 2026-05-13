import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMail, HiPhone, HiPaperAirplane, HiCheckCircle } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiGeeksforgeeks, SiHackerrank } from "react-icons/si";
import SectionHeading from "../components/SectionHeading";
import { SectionReveal } from "../utils/SectionReveal";
import { personalInfo } from "../data";

const CONTACT_INFO = [
  { Icon: HiMail,  label: "Email",  value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { Icon: HiPhone, label: "Phone",  value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
];

const SOCIALS = [
  { Icon: FaGithub,        href: personalInfo.socials.github,     label: "GitHub" },
  { Icon: FaLinkedin,      href: personalInfo.socials.linkedin,   label: "LinkedIn" },
  { Icon: SiGeeksforgeeks, href: personalInfo.socials.gfg,        label: "GFG" },
  { Icon: SiHackerrank,    href: personalInfo.socials.hackerrank, label: "HackerRank" },
];

const MAX_MSG = 500;

/* Floating-label input */
function FloatInput({ label, name, type = "text", value, onChange, required, multiline, rows }) {
  const Tag = multiline ? "textarea" : "input";
  const hasValue = value.length > 0;

  return (
    <div className="relative">
      <Tag
        name={name}
        type={!multiline ? type : undefined}
        value={value}
        onChange={onChange}
        required={required}
        rows={multiline ? rows : undefined}
        placeholder=" "
        className={`peer w-full px-4 pt-5 pb-2 rounded-xl glass-subtle text-foreground-heading text-sm outline-none border border-transparent focus:border-accent/50 dark:border-accent/20 dark:focus:border-accent/50 dark:bg-transparent transition-all duration-200 bg-transparent ${multiline ? "resize-none" : ""}`}
        aria-label={label}
      />
      <label
        className={`absolute left-4 transition-all duration-200 pointer-events-none text-foreground/60 ${
          hasValue
            ? "top-1.5 text-[10px] font-semibold text-accent"
            : "top-3.5 text-sm peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:text-accent"
        }`}
      >
        {label}
      </label>
    </div>
  );
}

export default function Contact() {
  const [form, setForm]   = useState({ name: "", email: "", message: "" });
  const [sent, setSent]   = useState(false);
  const [busy, setBusy]   = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "message" && value.length > MAX_MSG) return;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setBusy(true);
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body    = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`);
    setTimeout(() => {
      setSent(true);
      setBusy(false);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 5000);
    }, 400);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionReveal>
        <SectionHeading
          eyebrow="Let's Talk"
          title="Get In Touch"
          subtitle="Have a project in mind or just want to say hi? I'd love to hear from you."
        />
      </SectionReveal>

      <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">

        {/* Left — info */}
        <SectionReveal delay={0.08}>
          <div className="flex flex-col gap-7 text-left h-full">
            <p className="text-foreground text-[0.97rem] leading-relaxed">
              I'm currently open to new opportunities, collaborations, and interesting conversations.
              Whether it's a full-time role, freelance project, or research collaboration — let's connect!
            </p>

            <div className="space-y-3">
              {CONTACT_INFO.map(({ Icon, label, value, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="flex items-center gap-4 glass p-4 rounded-xl group transition-all duration-200 hover:border-accent/30"
                >
                  <div className="p-2.5 rounded-xl bg-gradient-accent text-white shadow-md shadow-violet-500/20 shrink-0">
                    <Icon size={17} />
                  </div>
                  <div>
                    <p className="text-[11px] text-foreground uppercase tracking-wider font-medium">{label}</p>
                    <p className="text-sm font-semibold text-foreground-heading group-hover:text-accent transition-colors duration-200">
                      {value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-foreground-heading mb-3">
                Find me on
              </p>
              <div className="flex gap-2.5">
                {SOCIALS.map(({ Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ y: -3, scale: 1.12 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="p-3 glass rounded-xl text-foreground hover:text-accent transition-colors duration-200"
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Right — form */}
        <SectionReveal delay={0.16}>
          <form
            onSubmit={handleSubmit}
            className="glass p-7 sm:p-8 flex flex-col gap-4 relative overflow-hidden"
          >
            {/* Top accent */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-accent rounded-t-[inherit]" />

            <FloatInput label="Your Name"    name="name"    value={form.name}    onChange={handleChange} required />
            <FloatInput label="Email Address" name="email"  type="email" value={form.email}   onChange={handleChange} required />
            <div className="relative">
              <FloatInput
                label="Your Message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                multiline
                rows={5}
              />
              {/* Character counter */}
              <span className="absolute bottom-2.5 right-3 text-[10px] text-foreground/40 font-mono">
                {form.message.length}/{MAX_MSG}
              </span>
            </div>

            <motion.button
              type="submit"
              disabled={busy || sent}
              whileHover={!busy && !sent ? { scale: 1.02 } : {}}
              whileTap={!busy && !sent ? { scale: 0.97 } : {}}
              className="relative flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-accent text-white font-semibold text-sm shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all duration-300 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.span
                    key="sent"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="flex items-center gap-2"
                  >
                    <HiCheckCircle size={17} /> Message Sent!
                  </motion.span>
                ) : (
                  <motion.span
                    key="send"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="flex items-center gap-2"
                  >
                    <HiPaperAirplane size={15} />
                    {busy ? "Opening mail client…" : "Send Message"}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <p className="text-center text-[11px] text-foreground/40">
              Opens your default mail client with the message pre-filled.
            </p>
          </form>
        </SectionReveal>
      </div>
    </section>
  );
}
