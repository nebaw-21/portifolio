import { motion } from "framer-motion";
import { SiDocker, SiKubernetes, SiLangchain, SiPython, SiPytorch, SiReact } from "react-icons/si";
import { skillGroups } from "../data/profile";
import { Icon, Reveal, SectionHeading, SpotlightCard } from "../ui/primitives";

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-28">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills across the"
          highlight="whole stack."
          subtitle="Evaluation methodology on top, production infrastructure underneath."
        />
        <TechCube />
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, gi) => (
          <Reveal key={g.title} delay={gi * 0.06}>
            <SpotlightCard className="group h-full p-7">
              <div className="flex items-center gap-3">
                <span className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${g.accent} text-ink shadow-lg`}>
                  <Icon name={g.icon} size={20} />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">{g.title}</h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {g.items.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.03 }}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-slate-300 transition hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const FACES = [SiPython, SiPytorch, SiDocker, SiKubernetes, SiReact, SiLangchain];
const FACE_COLORS = ["#facc15", "#f97316", "#38bdf8", "#60a5fa", "#38bdf8", "#34d399"];

function TechCube() {
  return (
    <div className="cube-scene mb-14 hidden shrink-0 place-items-center md:mr-16 md:grid" style={{ width: 180, height: 180 }}>
      <div className="relative">
        <div className="absolute inset-0 -z-10 scale-150 rounded-full bg-indigo-600/30 blur-3xl" />
        <div className="cube animate-cube" style={{ "--s": "120px" }}>
          {FACES.map((F, i) => (
            <div key={i} className="cube-face">
              <F size={48} color={FACE_COLORS[i]} style={{ filter: `drop-shadow(0 0 14px ${FACE_COLORS[i]})` }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
