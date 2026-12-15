import { Suspense, lazy, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { FaTelegramPlane } from "react-icons/fa";
import { profile } from "../data/profile";
import { Reveal } from "../ui/primitives";
import { NAV } from "./Navbar";

const Globe = lazy(() => import("../three/Globe"));

const SOCIALS = [
  [Github, profile.socials.github, "GitHub"],
  [Linkedin, profile.socials.linkedin, "LinkedIn"],
  [FaTelegramPlane, profile.socials.telegram, "Telegram"],
  [Instagram, profile.socials.instagram, "Instagram"],
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const globeRef = useRef(null);
  const globeVisible = useInView(globeRef, { margin: "200px" });
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 pt-28 pb-12">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-indigo-600/25 via-ink-2 to-sky-600/15">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-500/25 blur-3xl" />

          <div className="relative grid items-center lg:grid-cols-[1.15fr_1fr]">
            <div className="p-7 sm:p-10 md:p-16 lg:pr-4">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-sky-200">Contact</p>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-[-0.01em] text-white md:text-5xl">
                Have a model to evaluate or a system to build? <span className="whitespace-nowrap font-serif font-normal italic text-gradient pr-1">Let's talk.</span>
              </h2>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="btn-shine group relative inline-flex max-w-full items-center gap-2 overflow-hidden rounded-full bg-white px-5 py-3.5 text-sm font-semibold text-ink transition hover:bg-sky-100 sm:px-6 sm:text-base"
                >
                  <Mail size={18} /> {profile.email}
                  <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <button
                  onClick={copy}
                  className="inline-flex items-center gap-2 rounded-full glass px-5 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  {copied ? <Check size={16} className="text-emerald-300" /> : <Copy size={16} />}
                  {copied ? "Copied!" : "Copy email"}
                </button>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-indigo-300/40"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500/40 to-sky-500/30 text-white">
                    <Phone size={17} />
                  </span>
                  <span>
                    <span className="block text-xs text-slate-500">Phone</span>
                    <span className="font-medium text-white">{profile.phone}</span>
                  </span>
                </a>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-amber-400/35 to-orange-500/20 text-white">
                    <MapPin size={17} />
                  </span>
                  <span>
                    <span className="block text-xs text-slate-500">Location</span>
                    <span className="font-medium text-white">{profile.location}</span>
                  </span>
                </div>
              </div>

              <div className="mt-8 flex gap-3">
                {SOCIALS.map(([I, href, label]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:-translate-y-1 hover:border-sky-300/50 hover:text-white"
                  >
                    <I size={19} />
                  </a>
                ))}
              </div>
            </div>

            <div ref={globeRef} className="relative h-[360px] cursor-grab active:cursor-grabbing sm:h-[440px] lg:h-[560px]">
              <Suspense fallback={null}>
                <Globe active={globeVisible} />
              </Suspense>
              <p className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-slate-500">
                drag to spin · working remotely worldwide
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-6 pb-10">
      <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-sm text-slate-500 md:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Crafted with React, Tailwind &amp; Framer Motion.
        </p>
        <ul className="flex flex-wrap justify-center gap-5">
          {NAV.map(({ id, label }) => (
            <li key={id}>
              <a href={`/#${id}`} className="hover:text-white">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
