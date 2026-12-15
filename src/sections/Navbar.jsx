import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { profile } from "../data/profile";

export const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [onHome]);

  const href = (id) => (onHome ? `#${id}` : `/#${id}`);

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-indigo-400 via-blue-400 to-sky-300"
      />
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2 transition-all duration-500 ${
            scrolled ? "glass shadow-[0_8px_40px_-12px_rgba(79,70,229,0.45)]" : "border border-transparent"
          }`}
        >
          <Link to="/" className="group flex items-center gap-2.5 pl-2" aria-label="Home">
            <span className="font-display text-lg font-semibold tracking-[-0.01em] text-white">
              Nebiyu<span className="ml-1 font-serif text-xl font-normal italic tracking-normal text-sky-200 transition-colors group-hover:text-amber-200">Zewge</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map(({ id, label }) => (
              <li key={id} className="relative">
                <a
                  href={href(id)}
                  className={`relative z-10 block rounded-full px-4 py-2 text-sm transition-colors ${
                    active === id ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {label}
                </a>
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/[0.08] ring-1 ring-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-sky-200 sm:flex"
            >
              Resume <Download size={15} />
            </a>
            <button
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full glass text-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-ink/90 backdrop-blur-xl lg:hidden"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full glass text-white"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
            <ul className="flex h-full flex-col items-center justify-center gap-6">
              {NAV.map(({ id, label }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={href(id)}
                    onClick={() => setOpen(false)}
                    className="font-display text-4xl font-semibold text-white transition hover:text-gradient"
                  >
                    {label}
                  </a>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-ink"
                >
                  Download Resume <Download size={16} />
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
