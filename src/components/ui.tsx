import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-14 text-center md:mb-20">
      <div className="flex items-center justify-center gap-4">
        <span className="h-px w-10 bg-amber-400/40 md:w-16" />
        <span className="font-display text-sm uppercase tracking-[0.4em] text-amber-400">
          {eyebrow}
        </span>
        <span className="h-px w-10 bg-amber-400/40 md:w-16" />
      </div>
      <h2 className="font-display mt-4 text-4xl uppercase tracking-wide text-white md:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-stone-400">{description}</p>
      )}
      <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-amber-400 to-orange-600" />
    </Reveal>
  );
}
