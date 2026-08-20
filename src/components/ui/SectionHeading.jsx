import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { PetalMark } from "./PetalSwoosh";

export function SectionHeading({ eyebrow, title, copy, align = "center", className }) {
  return (
    <div className={cn(align === "center" ? "mx-auto text-center" : "text-left", "max-w-3xl", className)}>
      {eyebrow ? (
        <div
          className={cn(
            "mb-4 inline-flex items-center gap-2 rounded-full border border-petal/25 bg-petal/10 px-3 py-1 text-xs font-medium tracking-[0.18em] text-petal-light uppercase",
            align === "center" && "mx-auto"
          )}
        >
          <PetalMark className="h-3.5 w-3.5" />
          {eyebrow}
        </div>
      ) : null}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>
      {copy ? (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 text-base leading-relaxed text-steel md:text-lg"
        >
          {copy}
        </motion.p>
      ) : null}
    </div>
  );
}

export function PageHero({ title, copy, eyebrow }) {
  return (
    <section className="relative overflow-hidden border-b border-white/5 pt-32 pb-16 md:pt-40 md:pb-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,162,39,0.12),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-4">
        <SectionHeading eyebrow={eyebrow} title={title} copy={copy} align="left" />
      </div>
    </section>
  );
}
