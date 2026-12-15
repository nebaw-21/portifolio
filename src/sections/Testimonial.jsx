import { Linkedin, Quote } from "lucide-react";
import { testimonials } from "../data/profile";
import { Reveal } from "../ui/primitives";

export default function Testimonial() {
  const t = testimonials[0];
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <figure className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-indigo-950/60 via-ink-2 to-ink-2">
          <div aria-hidden className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-indigo-500/25 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
          
          <div className="relative grid items-center gap-10 p-8 sm:p-12 md:grid-cols-[15rem_1fr] md:gap-14 md:p-14">
            {/* Person */}
            <figcaption className="flex flex-row items-center gap-5 md:flex-col md:items-start md:gap-0">
              <div className="relative">
                <div aria-hidden className="absolute -inset-2 rounded-full bg-gradient-to-br from-indigo-500 via-sky-400 to-amber-300 opacity-60 blur-lg" />
                <div className="relative rounded-full bg-gradient-to-br from-indigo-400 via-sky-400 to-amber-300 p-[3px]">
                  <img src={t.image} alt={t.name} className="h-20 w-20 rounded-full object-cover md:h-28 md:w-28" />
                </div>
              </div>
              <div className="md:mt-6">
                <p className="font-display text-xl font-semibold text-white">{t.name}</p>
                <p className="mt-1 text-sm text-slate-400">{t.role}</p>
                <a
                  href={t.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
                >
                  <Linkedin size={13} /> View on LinkedIn
                </a>
              </div>
            </figcaption>

            {/* Quote */}
            <div className="relative md:border-l md:border-white/10 md:pl-14">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-400 text-white shadow-lg shadow-indigo-600/30">
                <Quote size={20} className="fill-current" />
              </span>
              <p className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-sky-300/80">Kind words</p>
              <blockquote className="mt-4 text-lg leading-relaxed text-slate-300 md:text-xl md:leading-relaxed">
                {t.text}
              </blockquote>
            </div>
          </div>
        </figure>
      </Reveal>
    </section>
  );
}
