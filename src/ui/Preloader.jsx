import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1];

function Letters({ word, delay = 0, className = "" }) {
  return (
    <span className={`inline-flex overflow-hidden pb-[0.14em] ${className}`}>
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.9, delay: delay + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

/** Elegant intro: name reveal, thin progress line + counter, curtain lifts on exit. */
export default function Preloader() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const c = animate(0, 100, { duration: 1.9, ease: [0.65, 0, 0.35, 1], onUpdate: (v) => setPct(Math.round(v)) });
    return () => c.stop();
  }, []);

  return (
    <motion.div
      key="preloader"
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.9, ease: EASE } }}
      className="fixed inset-0 z-[100] overflow-hidden bg-ink"
    >
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.22),rgba(56,189,248,0.06)_45%,transparent_70%)]"
      />

      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.7em" }}
          animate={{ opacity: 1, letterSpacing: "0.4em" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-[11px] font-medium uppercase text-slate-400"
        >
          Portfolio
        </motion.p>

        <h1 className="mt-5 flex flex-wrap items-baseline justify-center gap-x-4 text-6xl leading-none text-white sm:text-8xl">
          <Letters word="Nebiyu" delay={0.15} className="font-display font-semibold tracking-[-0.02em]" />
          <Letters word="Zewge" delay={0.45} className="font-serif italic text-sky-200" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-6 text-sm text-slate-400 sm:text-base"
        >
          AI Model Evaluation &amp; Software Engineering
        </motion.p>
      </div>

      <div className="absolute inset-x-6 bottom-10 sm:inset-x-12">
        <div className="flex items-end justify-between text-xs text-slate-500">
          <span>Addis Ababa, Ethiopia</span>
          <span className="font-display text-3xl font-light tabular-nums text-white sm:text-4xl">
            {pct}
            <span className="text-slate-500">%</span>
          </span>
        </div>
        <div className="mt-4 h-px w-full bg-white/10">
          <div className="h-full bg-gradient-to-r from-indigo-400 via-sky-300 to-amber-200" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </motion.div>
  );
}
