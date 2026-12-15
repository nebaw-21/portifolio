import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, BadgeCheck, Calendar, Expand, GraduationCap, MapPin, X } from "lucide-react";
import { certificates, education } from "../data/profile";
import { Reveal, SectionHeading, SpotlightCard } from "../ui/primitives";

export default function Education() {
  const [open, setOpen] = useState(null);
  const [start, end] = education.period.split("—").map((s) => s.trim());

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="education" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Education & Certifications" title="Foundations &" highlight="credentials." />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.35fr]">
        {/* Degree */}
        <Reveal>
          <SpotlightCard tilt={3} className="relative flex h-full flex-col overflow-hidden p-8 sm:p-10">
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />

            <div className="relative flex items-center justify-between">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-400 text-white shadow-lg shadow-indigo-600/30">
                <GraduationCap size={26} />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/30">
                <BadgeCheck size={14} /> Graduated
              </span>
            </div>

            <p className="relative mt-8 text-xs font-medium uppercase tracking-[0.2em] text-sky-300/80">Degree</p>
            <h3 className="relative mt-2 font-display text-3xl font-semibold leading-tight text-white">{education.degree}</h3>
            <p className="relative mt-3 text-lg text-slate-300">{education.school}</p>

            {/* Study timeline */}
            <div className="relative mt-auto pt-10">
              <div className="flex items-center justify-between text-xs font-medium text-slate-400">
                <span>{start}</span>
                <span>{end}</span>
              </div>
              <div className="relative mt-3 h-1.5 rounded-full bg-white/5">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-indigo-500 via-sky-400 to-amber-300"
                />
                <span className="absolute -left-1 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-ink bg-indigo-400" />
                <span className="absolute -right-1 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-ink bg-amber-300 shadow-[0_0_14px_rgba(251,191,36,0.8)]" />
              </div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
                <span className="flex items-center gap-2">
                  <MapPin size={15} className="text-sky-300" /> {education.location}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar size={15} className="text-sky-300" /> 4-year program
                </span>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Certificates */}
        <div id="certifications" className="grid gap-6 sm:grid-cols-2">
          {certificates.map((c, i) => (
            <Reveal key={c.id} delay={0.1 * i} className="h-full">
              <SpotlightCard
                as="button"
                tilt={4}
                onClick={() => setOpen(c)}
                className="group flex h-full w-full flex-col p-3 text-left"
              >
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-100 to-slate-300 p-3">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-white shadow-lg shadow-black/30">
                    <img
                      src={c.image}
                      alt={c.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <span className="absolute inset-0 grid place-items-center bg-ink/60 opacity-0 backdrop-blur-[2px] transition duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-xl">
                      <Expand size={15} /> View certificate
                    </span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                  <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-amber-200/80">
                    <Award size={14} className="text-amber-300" />
                    {c.issuer}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{c.description}</p>
                  <div className="mt-auto flex items-center justify-between pt-5 text-xs">
                    <span className="rounded-full bg-white/5 px-3 py-1 text-slate-300 ring-1 ring-white/10">{c.date}</span>
                    <span className="text-sky-300 transition group-hover:translate-x-0.5">View →</span>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[80] grid place-items-center bg-ink/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 24, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="relative"
            >
              <img src={open.image} alt={open.title} className="max-h-[85vh] max-w-full rounded-2xl shadow-2xl" />
              <button
                onClick={() => setOpen(null)}
                className="absolute -right-3 -top-3 grid h-10 w-10 place-items-center rounded-full bg-white text-ink"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
