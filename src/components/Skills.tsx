import { motion } from "framer-motion";
import { Cloud, Code2, Database, FlaskConical, Layers } from "lucide-react";
import { skills } from "../data/resume";
import { Reveal, SectionHeading } from "./ui";

const icons = [Code2, Layers, Database, Cloud, FlaskConical];

const chipContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const chip = {
  hidden: { opacity: 0, scale: 0.7, y: 8 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 260, damping: 18 },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading
        eyebrow="Toolbox"
        title="Skills & Technologies"
        description="The stack I use to design, build, test, and ship production software."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={group.category} delay={i * 0.08} className="h-full">
              <div className="glass glass-hover h-full rounded-2xl p-6">
                <div className="mb-5 flex items-center gap-3">
                  <span className="rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-600/20 p-2.5 text-cyan-300">
                    <Icon size={20} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {group.category}
                  </h3>
                </div>
                <motion.div
                  variants={chipContainer}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-60px" }}
                  className="flex flex-wrap gap-2.5"
                >
                  {group.items.map((item) => (
                    <motion.span
                      key={item}
                      variants={chip}
                      className="cursor-default rounded-lg border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                    >
                      {item}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
