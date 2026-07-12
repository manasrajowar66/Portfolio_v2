import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { Suspense, lazy } from "react";
const Hero3D = lazy(() => import("./Hero3D"));
import { profile } from "../data/resume";
import { useTypewriter } from "../hooks/useTypewriter";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: 0.15 + i * 0.12, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  const typed = useTypewriter(profile.typewriterRoles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="absolute -bottom-32 right-0 h-[380px] w-[520px] rounded-full bg-violet-600/10 blur-[140px]" />
      <Suspense fallback={null}>
        <Hero3D />
      </Suspense>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-24">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mb-6"
        >
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-slate-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Available for new opportunities
          </span>
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-display text-5xl font-bold leading-tight text-white md:text-7xl"
        >
          Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-display mt-4 h-10 text-2xl font-semibold text-slate-200 md:text-3xl"
        >
          {typed}
          <span className="ml-1 animate-pulse text-cyan-400">|</span>
        </motion.p>

        <motion.p
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-400"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-cyan-500/25 transition-transform hover:scale-[1.04] active:scale-95"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="glass glass-hover rounded-xl px-7 py-3.5 font-semibold text-white"
          >
            Get In Touch
          </a>
          <a
            href={profile.resumeFile}
            download="Manas-Rajowar-Resume.pdf"
            className="inline-flex items-center gap-2 px-2 py-3 font-medium text-slate-300 transition-colors hover:text-cyan-300"
          >
            <Download size={18} /> Resume
          </a>
        </motion.div>

        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-10 flex items-center gap-5"
        >
          {[
            { icon: Github, href: profile.socials.github, label: "GitHub" },
            { icon: Linkedin, href: profile.socials.linkedin, label: "LinkedIn" },
            { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="glass rounded-full p-3 text-slate-300 transition-all hover:-translate-y-1 hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Icon size={20} />
            </a>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-slate-400 hover:text-cyan-300"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown size={22} />
        </motion.div>
      </motion.a>
    </section>
  );
}
