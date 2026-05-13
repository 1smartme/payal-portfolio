import { motion } from "framer-motion";

export default function GlowButton({ children, onClick, href, variant = "primary", className = "" }) {
  const base =
    "inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 cursor-pointer";
  const styles = {
    primary:
      "bg-gradient-accent text-white shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-105",
    outline:
      "border border-accent text-accent hover:bg-accent-soft hover:scale-105",
    ghost: "text-foreground hover:text-accent hover:bg-accent-soft",
  };

  const Tag = href ? "a" : "button";
  return (
    <motion.div whileTap={{ scale: 0.96 }} className="inline-block">
      <Tag
        href={href}
        target={href ? "_blank" : undefined}
        rel={href ? "noopener noreferrer" : undefined}
        onClick={onClick}
        className={`${base} ${styles[variant]} ${className}`}
      >
        {children}
      </Tag>
    </motion.div>
  );
}
