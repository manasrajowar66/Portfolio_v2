import { profile } from "../data/resume";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-14 text-center">
      <p className="font-display text-xs tracking-[0.45em] text-stone-500">
        WRITTEN, DIRECTED &amp; ENGINEERED BY
      </p>
      <p className="font-display mt-2 text-2xl tracking-widest text-white">
        {profile.name.toUpperCase()}
      </p>
      <p className="font-display mt-6 text-3xl tracking-[0.3em] text-amber-400/80">
        FIN.
      </p>
      <p className="mt-6 text-sm text-stone-500">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
}
