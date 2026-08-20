import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function Spotlight({ className, fill = "rgba(201,162,39,0.18)" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const parent = el.parentElement;
    if (!parent) return;

    const onMove = (e) => {
      const rect = parent.getBoundingClientRect();
      el.style.left = `${e.clientX - rect.left}px`;
      el.style.top = `${e.clientY - rect.top}px`;
    };

    parent.addEventListener("mousemove", onMove);
    return () => parent.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "pointer-events-none absolute z-0 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-500",
        className
      )}
      style={{
        background: `radial-gradient(circle, ${fill} 0%, transparent 68%)`,
        left: "50%",
        top: "30%",
      }}
    />
  );
}

export function GridBackground({ className }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 z-0 overflow-hidden", className)}>
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(201,162,39,0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(201,162,39,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 0%, black 20%, transparent 80%)",
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-neutral-800/80">
        <div className="absolute left-1/2 h-px w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-petal to-transparent" />
      </div>
    </div>
  );
}
