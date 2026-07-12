import { Award, GraduationCap, Trophy } from "lucide-react";
import { codingProfiles, education } from "../data/resume";
import { Reveal, SectionHeading } from "./ui";

export default function Education() {
  return (
    <section id="education" className="section">
      <SectionHeading
        eyebrow="Background"
        title="Education & Achievements"
      />

      <div className="grid gap-10 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-3">
          {education.map((edu, i) => (
            <Reveal key={edu.degree} delay={i * 0.1}>
              <div className="glass glass-hover flex items-start gap-5 rounded-2xl p-6">
                <span className="rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-600/20 p-3 text-cyan-300">
                  <GraduationCap size={22} />
                </span>
                <div className="grow">
                  <h3 className="font-display font-semibold text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{edu.institution}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
                    <span className="text-slate-500">{edu.period}</span>
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-0.5 text-xs font-semibold text-emerald-300">
                      {edu.score}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="lg:col-span-2">
          <Reveal delay={0.15}>
            <div className="glass rounded-2xl p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-600/20 p-2.5 text-amber-300">
                  <Trophy size={20} />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">
                  Coding Profiles
                </h3>
              </div>
              <div className="space-y-4">
                {codingProfiles.map((cp) => (
                  <a
                    key={cp.platform}
                    href={cp.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 transition-all hover:border-cyan-400/40 hover:bg-white/[0.08]"
                  >
                    <div>
                      <p className="font-medium text-white group-hover:text-cyan-300">
                        {cp.platform}
                      </p>
                      <p className="text-sm text-slate-400">{cp.detail}</p>
                    </div>
                    <Award
                      size={18}
                      className="text-slate-500 transition-colors group-hover:text-cyan-300"
                    />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
