import { useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function GlowCard({ children, className }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  const onMove = (e) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;
    setPos({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-petal/15 bg-ink-soft/80 p-px",
        className
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute z-0 size-56 rounded-full bg-gradient-to-r from-petal via-navy to-petal-light blur-3xl transition-opacity duration-500",
          visible ? "opacity-100" : "opacity-0"
        )}
        style={{ top: pos.y - 112, left: pos.x - 112 }}
      />
      <div className="relative z-10 h-full rounded-[15px] bg-ink-soft/90 p-6">{children}</div>
    </motion.div>
  );
}
