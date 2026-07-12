import { useState } from "react";
import type { FormEvent } from "react";
import { Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { profile } from "../data/resume";
import { Reveal, SectionHeading } from "./ui";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-stone-500 outline-none transition-colors focus:border-amber-400/60 focus:bg-white/[0.07]";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      name ? `Portfolio inquiry from ${name}` : "Portfolio inquiry"
    );
    const body = encodeURIComponent(
      `${message}\n\n— ${name}${email ? ` (${email})` : ""}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section">
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[420px] bg-gradient-to-t from-red-800/10 to-transparent blur-2xl" />
      <SectionHeading
        eyebrow="Final Scene"
        title="Write The Next Chapter"
        description="Have a project in mind, a role to fill, or just want to talk tech? Drop me a message — I usually reply within a day."
      />

      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-2">
          <Reveal>
            <a
              href={`mailto:${profile.email}`}
              className="glass glass-hover flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-600/20 p-3 text-amber-300">
                <Mail size={22} />
              </span>
              <span>
                <span className="block text-sm text-stone-500">Email me at</span>
                <span className="block break-all font-medium text-white">
                  {profile.email}
                </span>
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass flex items-center gap-4 rounded-2xl p-5">
              <span className="rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-600/20 p-3 text-amber-300">
                <MapPin size={22} />
              </span>
              <span>
                <span className="block text-sm text-stone-500">Based in</span>
                <span className="block font-medium text-white">
                  {profile.location} · open to remote
                </span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="glass rounded-2xl p-5">
              <p className="mb-4 text-sm text-stone-500">Or find me on</p>
              <div className="flex gap-4">
                {[
                  { icon: Github, href: profile.socials.github, label: "GitHub" },
                  {
                    icon: Linkedin,
                    href: profile.socials.linkedin,
                    label: "LinkedIn",
                  },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="glass rounded-full p-3 text-stone-300 transition-all hover:-transtone-y-1 hover:border-amber-400/50 hover:text-amber-300"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="glass rounded-3xl p-7 md:p-9">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-stone-300">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-stone-300">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@company.com"
                  className={inputClass}
                />
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-stone-300">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or opportunity…"
                className={`${inputClass} resize-none`}
              />
            </div>
            <button
              type="submit"
              className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-4 font-semibold text-white shadow-lg shadow-amber-500/25 transition-transform hover:scale-[1.02] active:scale-95 sm:w-auto"
            >
              <Send size={19} /> Send Message
            </button>
            <p className="mt-4 text-xs text-stone-500">
              Submitting opens your email app with the message pre-filled — no
              data is stored on this site.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
