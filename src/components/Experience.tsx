import { Briefcase, ChevronRight } from "lucide-react";
import { experience } from "../data/resume";
import { Reveal, SectionHeading } from "./ui";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="absolute left-0 top-1/3 -z-10 h-[420px] w-[420px] rounded-full bg-amber-500/5 blur-[120px]" />
      <SectionHeading
        eyebrow="Scene 02"
        title="The Journey"
        description={`${experience.company} · ${experience.period}`}
      />

      <div className="relative ml-3 border-l-2 border-white/10 pl-8 md:ml-6 md:pl-12">
        {experience.roles.map((role, roleIdx) => (
          <div key={role.title} className="relative pb-14 last:pb-0">
            <span className="absolute -left-[3.35rem] top-1 hidden h-9 w-9 items-center justify-center rounded-full border border-amber-400/40 bg-[#0a0c1a] text-amber-300 shadow-[0_0_20px_rgba(233,171,77,0.3)] md:flex">
              <Briefcase size={16} />
            </span>
            <span className="absolute -left-[2.55rem] top-2 h-4 w-4 rounded-full border-2 border-amber-400 bg-[#05060f] md:hidden" />

            <Reveal delay={roleIdx * 0.1}>
              <h3 className="font-display text-2xl font-bold text-white">
                {role.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-amber-300/80">
                {experience.company}
              </p>
            </Reveal>

            <div className="mt-6 grid gap-5 lg:grid-cols-1">
              {role.projects.map((project, i) => (
                <Reveal key={project.name} delay={0.12 + i * 0.1}>
                  <div className="glass glass-hover rounded-2xl p-6">
                    <h4 className="font-display mb-3 text-lg font-semibold text-white">
                      {project.name}
                    </h4>
                    <ul className="space-y-2">
                      {project.points.map((point) => (
                        <li key={point} className="flex gap-2 text-sm leading-relaxed text-stone-400">
                          <ChevronRight
                            size={16}
                            className="mt-0.5 shrink-0 text-amber-400"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
