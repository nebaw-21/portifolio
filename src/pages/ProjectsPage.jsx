import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { projects } from "../data/profile";
import { ProjectCard } from "../sections/Projects";
import { SectionHeading } from "../ui/primitives";
import { Footer } from "../sections/Contact";

const FILTERS = ["All", "React", "Laravel", "AI", "JavaScript", "Game"];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  useEffect(() => window.scrollTo(0, 0), []);

  const list = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.tags.some((t) => t.includes(filter)))),
    [filter]
  );

  return (
    <main className="mx-auto max-w-6xl px-6 pt-36">
      <Link to="/" className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
        <ArrowLeft size={16} /> Back home
      </Link>
      <SectionHeading
        eyebrow="Archive"
        title="Every project,"
        highlight="in one place."
        subtitle="Open-source work from my GitHub — filter by technology."
      />

      <div className="mb-10 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`relative rounded-full px-4 py-2 text-sm transition ${filter === f ? "text-ink" : "text-slate-300 hover:text-white glass"}`}
          >
            {filter === f && (
              <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
            )}
            <span className="relative">{f}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-5 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      <Footer />
    </main>
  );
}
