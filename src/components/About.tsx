import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Code2, Rocket, Server, Sparkles } from "lucide-react";
import { about, stats } from "../data/resume";
import { Reveal, SectionHeading } from "./ui";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="text-gradient font-display text-4xl font-bold md:text-5xl">
      {display}
      {suffix}
    </span>
  );
}

const highlights = [
  {
    icon: Code2,
    title: "Frontend Craft",
    text: "Responsive, animated interfaces with React, Next.js & Angular.",
  },
  {
    icon: Server,
    title: "Backend Depth",
    text: "Node.js & Spring Boot APIs, optimized PostgreSQL schemas, Redis caching.",
  },
  {
    icon: Rocket,
    title: "Real-Time Systems",
    text: "WebSockets, live dashboards, chat, proctoring & collaboration tools.",
  },
  {
    icon: Sparkles,
    title: "Product Mindset",
    text: "End-to-end ownership from idea to deployment on Docker, AWS, GCP & Azure.",
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeading
        eyebrow="Scene 01"
        title="The Origin Story"
        description="Every good story has a beginning. Here's mine — and what I bring to yours."
      />

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <p className="text-lg leading-relaxed text-stone-400">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.3}>
            <div className="mt-8 grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="glass glass-hover rounded-2xl p-5 text-center">
                  <Counter value={s.value} suffix={s.suffix} />
                  <p className="mt-2 text-sm text-stone-400">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={0.1 + i * 0.1}>
              <div className="glass glass-hover h-full rounded-2xl p-6">
                <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-600/20 p-3 text-amber-300">
                  <h.icon size={24} />
                </div>
                <h3 className="font-display mb-2 text-lg font-semibold text-white">
                  {h.title}
                </h3>
                <p className="text-sm leading-relaxed text-stone-400">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
