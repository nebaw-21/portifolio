import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { projects } from "../data/profile";
import { Reveal, SectionHeading, SpotlightCard } from "../ui/primitives";

export function ProjectCard({ p, large = false }) {
  return (
    <SpotlightCard
      as="a"
      href={p.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex h-full flex-col overflow-hidden p-2 ${large ? "md:flex-row" : ""}`}
    >
      <div className={`relative overflow-hidden rounded-2xl bg-ink-2 ${large ? "aspect-video md:aspect-auto md:w-1/2" : "aspect-video"}`}>
        <img
          src={p.image}
          alt={p.title}
          loading="lazy"
          className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
        <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition group-hover:opacity-100 group-hover:rotate-0 -rotate-45">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <div className={`flex flex-1 flex-col p-5 ${large ? "md:justify-center md:p-8" : ""}`}>
        <h3 className={`font-display font-semibold text-white ${large ? "text-2xl" : "text-lg"}`}>{p.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{p.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {p.tags.map((t) => (
            <span key={t} className="text-xs text-slate-400">
              #{t.replace(/\s+/g, "")}
            </span>
          ))}
        </div>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition group-hover:text-white">
          <Github size={15} /> View on GitHub
        </span>
      </div>
    </SpotlightCard>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const [first, ...rest] = featured;

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've"
          highlight="built."
          subtitle="A selection of web, backend and AI projects from my GitHub."
        />
        <Reveal className="mb-14">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
          >
            All {projects.length} projects
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <Reveal className="md:col-span-2 lg:col-span-3">
          <ProjectCard p={first} large />
        </Reveal>
        {rest.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
