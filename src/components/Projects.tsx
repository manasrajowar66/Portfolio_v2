import { motion, useMotionValue, useSpring } from "framer-motion";
import { ExternalLink, Github, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { projects } from "../data/resume";
import { Reveal, SectionHeading } from "./ui";

function TiltCard({ children }: { children: ReactNode }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 160, damping: 18 });
  const springY = useSpring(rotateY, { stiffness: 160, damping: 18 });

  return (
    <div style={{ perspective: 1200 }} className="h-full">
      <motion.div
        style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          rotateY.set(((e.clientX - rect.left) / rect.width - 0.5) * 10);
          rotateX.set(-((e.clientY - rect.top) / rect.height - 0.5) * 10);
        }}
        onMouseLeave={() => {
          rotateX.set(0);
          rotateY.set(0);
        }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="absolute right-0 top-1/4 -z-10 h-[420px] w-[420px] rounded-full bg-orange-600/5 blur-[120px]" />
      <SectionHeading
        eyebrow="Scene 03"
        title="Featured Productions"
        description="Personal products I wrote, directed, and shipped — end to end."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={i * 0.15} className="h-full">
            <TiltCard>
              <article className="glass flex h-full flex-col overflow-hidden rounded-3xl transition-colors hover:border-amber-400/30">
                <div
                  className={`relative flex h-40 items-center justify-center bg-gradient-to-br ${project.accent} bg-opacity-20`}
                >
                  <div className="absolute inset-0 bg-[#05060f]/60" />
                  <div className="relative flex items-center gap-3">
                    <Sparkles className="text-white/80" size={26} />
                    <h3 className="font-display text-3xl font-bold text-white drop-shadow">
                      {project.name}
                    </h3>
                  </div>
                </div>

                <div className="flex grow flex-col p-7">
                  <p className="font-display mb-4 font-semibold text-amber-300">
                    {project.short}
                  </p>
                  <ul className="mb-6 space-y-2.5">
                    {project.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2 text-sm leading-relaxed text-stone-400"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-stone-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-stone-300 transition-colors hover:text-amber-300"
                      >
                        <Github size={17} /> Source Code
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-stone-300 transition-colors hover:text-amber-300"
                      >
                        <ExternalLink size={17} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
