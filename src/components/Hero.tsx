import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail, Play } from "lucide-react";
import { Suspense, lazy } from "react";
import { profile } from "../data/resume";
import { useTypewriter } from "../hooks/useTypewriter";

const Hero3D = lazy(() => import("./Hero3D"));

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: 0.3 + i * 0.14, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  const typed = useTypewriter(profile.typewriterRoles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Letterbox bars — the opening-shot frame. */}
      <motion.div
        initial={{ scaleY: 3 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 top-0 z-20 h-10 origin-top bg-black md:h-14"
      />
      <motion.div
        initial={{ scaleY: 3 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 bottom-0 z-20 h-10 origin-bottom bg-black md:h-14"
      />

      <div className="bg-grid absolute inset-0" />
      <div className="absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[140px]" />
      <div className="absolute -bottom-32 right-0 h-[380px] w-[520px] rounded-full bg-red-800/10 blur-[140px]" />
      <Suspense fallback={null}>
        <Hero3D />
      </Suspense>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 pt-24 md:pb-0">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-display mb-5 text-sm tracking-[0.45em] text-amber-400/90"
        >
          A MANAS RAJOWAR PRODUCTION
        </motion.p>

        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mb-6"
        >
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-stone-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
            </span>
            Now showing — available for new opportunities
          </span>
        </motion.div>

        <motion.h1
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-display text-6xl leading-none tracking-wide text-white md:text-8xl"
        >
          <span className="text-gradient">{profile.name}</span>
        </motion.h1>

        <motion.p
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-display mt-4 min-h-20 text-2xl tracking-widest text-stone-200 sm:min-h-10 md:text-3xl"
        >
          <span className="mr-3 text-stone-500">STARRING</span>
          {typed}
          <span className="ml-1 animate-pulse text-amber-400">|</span>
        </motion.p>

        <motion.p
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-400"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-amber-500/25 transition-transform hover:scale-[1.04] active:scale-95"
          >
            <Play size={18} className="fill-current" /> Watch My Work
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
            className="inline-flex items-center gap-2 px-2 py-3 font-medium text-stone-300 transition-colors hover:text-amber-300"
          >
            <Download size={18} /> Resume
          </a>
        </motion.div>

        <motion.div
          custom={6}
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
              className="glass rounded-full p-3 text-stone-300 transition-all hover:-translate-y-1 hover:border-amber-400/50 hover:text-amber-300"
            >
              <Icon size={20} />
            </a>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to the first scene"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-16 left-1/2 z-10 hidden -translate-x-1/2 text-center text-stone-400 hover:text-amber-300 md:bottom-20 md:block"
      >
        <p className="font-display mb-1 text-xs tracking-[0.35em]">
          SCROLL TO BEGIN
        </p>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="flex justify-center"
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  );
}
