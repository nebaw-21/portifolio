import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { experiences } from "../data/profile";
import { Reveal, SectionHeading, SpotlightCard, Tag } from "../ui/primitives";

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've been"
        highlight="building."
        subtitle="From benchmark design for frontier AI labs to production platforms used in the real world."
      />

      <div ref={ref} className="relative">
        {/* Timeline rail */}
        <div className="absolute left-[11px] top-2 bottom-2 w-px bg-white/10 md:left-[calc(12rem+11px)]" />
        <motion.div
          style={{ height }}
          className="absolute left-[11px] top-2 w-px bg-gradient-to-b from-indigo-400 via-blue-400 to-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.8)] md:left-[calc(12rem+11px)]"
        />

        <ol className="space-y-10">
          {experiences.map((exp, i) => (
            <li key={exp.company} className="relative grid gap-4 pl-10 md:grid-cols-[12rem_1fr] md:gap-10 md:pl-0">
              {/* Date column */}
              <Reveal delay={0.05} className="md:pt-6 md:text-right md:pr-6">
                <p className="text-sm font-medium text-sky-200">{exp.period}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 md:justify-end">
                  <MapPin size={12} /> {exp.location}
                </p>
              </Reveal>

              {/* Dot */}
              <span className="absolute left-0 top-1 md:left-[12rem] md:top-7">
                <span className={`relative grid h-[23px] w-[23px] place-items-center rounded-full border border-white/20 bg-ink`}>
                  <span className={`h-2.5 w-2.5 rounded-full ${exp.current ? "bg-emerald-400" : "bg-indigo-400"}`} />
                  {exp.current && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/30" />}
                </span>
              </span>

              <Reveal delay={0.1 + i * 0.02} className="md:pl-10">
                <SpotlightCard tilt={2} className="p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white md:text-2xl">{exp.role}</h3>
                      <p className="mt-1 flex items-center gap-2 text-slate-300">
                        <Briefcase size={15} className="text-indigo-300" />
                        <span className="text-gradient font-medium">{exp.company}</span>
                      </p>
                    </div>
                    {exp.current && (
                      <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/30">
                        Current
                      </span>
                    )}
                  </div>

                  <ul className="mt-5 space-y-3">
                    {exp.points.map(([lead, rest]) => (
                      <li key={lead} className="flex gap-3 leading-relaxed text-slate-400">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-indigo-400 to-sky-400" />
                        <span>
                          <strong className="font-semibold text-slate-200">{lead}</strong> {rest}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
