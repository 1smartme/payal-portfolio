import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background"
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #8b3dff, transparent 70%)" }}
      />

      <div className="relative flex flex-col items-center gap-5">
        {/* Spinner */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-2 border-accent/15" />
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-accent"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          {/* Inner dot */}
          <motion.div
            className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-accent"
            animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>

        {/* Name */}
        <motion.p
          className="shimmer-text font-extrabold text-2xl tracking-tight"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          Payal Shete
        </motion.p>

        {/* Tagline */}
        <motion.p
          className="text-foreground text-xs tracking-widest uppercase opacity-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          AI &amp; Full Stack Developer
        </motion.p>

        {/* Progress bar */}
        <div className="w-40 h-[2px] rounded-full bg-accent/15 overflow-hidden mt-1">
          <motion.div
            className="h-full bg-gradient-accent rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          />
        </div>
      </div>
    </motion.div>
  );
}
