import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const glowRef = useRef(null);
  const pos = useRef({ x: -300, y: -300 });
  const cur = useRef({ x: -300, y: -300 });
  const raf = useRef(null);

  useEffect(() => {
    // Don't render on touch-primary devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    const tick = () => {
      // Lerp for smooth lag effect
      cur.current.x += (pos.current.x - cur.current.x) * 0.1;
      cur.current.y += (pos.current.y - cur.current.y) * 0.1;
      if (glowRef.current) {
        glowRef.current.style.transform =
          `translate(${cur.current.x - 128}px, ${cur.current.y - 128}px)`;
      }
      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[998] w-64 h-64 rounded-full will-change-transform"
      style={{
        background: "radial-gradient(circle, rgba(139,61,255,0.07) 0%, transparent 68%)",
      }}
    />
  );
}
