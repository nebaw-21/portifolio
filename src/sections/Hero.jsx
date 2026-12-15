import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Briefcase, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { FaTelegramPlane } from "react-icons/fa";
import portrait from "../assets/nebiyu-portrait.jpg";
import { experiences, profile, stats } from "../data/profile";

const HeroScene = lazy(() => import("../three/HeroScene"));

function useIsWide() {
  const [wide, setWide] = useState(() => typeof window !== "undefined" && window.innerWidth >= 1024);
  useEffect(() => {
    const on = () => setWide(window.innerWidth >= 1024);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return wide;
}


const fade = (d) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const wide = useIsWide();
  const sceneRef = useRef(null);
  const sceneVisible = useInView(sceneRef, { margin: "100px" });
  const current = experiences[0];

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-24">
      <div ref={sceneRef} aria-hidden className="pointer-events-none absolute inset-0 -z-0">
        <Suspense fallback={null}>
          <HeroScene key={wide ? "w" : "n"} wide={wide} active={sceneVisible} />
        </Suspense>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <motion.div {...fade(0.1)} className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-2 pr-4 text-sm text-slate-300 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </motion.div>

          <motion.h1
            {...fade(0.2)}
            className="mt-8 font-display text-[2.9rem] font-semibold leading-[1.05] tracking-[-0.01em] text-white sm:text-6xl lg:text-[4.6rem]"
          >
            Making <span className="font-serif text-[1.08em] font-normal italic tracking-[-0.01em] text-gradient">AI&nbsp;models</span>
            <br />
            more reliable.
          </motion.h1>

          <motion.p {...fade(0.35)} className="mt-7 max-w-xl text-lg leading-relaxed text-slate-400">
            I'm <span className="font-medium text-white">Nebiyu Zewge</span>, a software engineer specialising in AI model
            evaluation &amp; training. I build SWE benchmarks, agentic tasks and verifiers for frontier AI labs, and ship
            production full-stack systems.
          </motion.p>

          <motion.div {...fade(0.5)} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-[0_10px_40px_-10px_rgba(129,140,248,0.7)] transition hover:bg-sky-100"
            >
              Let's work together
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
            >
              Download résumé <Download size={16} />
            </a>
          </motion.div>

          <motion.div {...fade(0.65)} className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <MapPin size={15} /> {profile.location}
            </span>
            <span className="hidden h-4 w-px bg-white/10 sm:block" />
            <div className="flex items-center gap-5">
              {[
                [Github, profile.socials.github, "GitHub"],
                [Linkedin, profile.socials.linkedin, "LinkedIn"],
                [FaTelegramPlane, profile.socials.telegram, "Telegram"],
                [Mail, `mailto:${profile.email}`, "Email"],
              ].map(([I, href, label]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-slate-400 transition hover:-translate-y-0.5 hover:text-white"
                >
                  <I size={18} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <Portrait current={current} />
      </div>
    </section>
  );
}

/** Portrait with a gentle 3D tilt toward the cursor. */
function Portrait({ current }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 20 });
  const gx = useTransform(mx, [-0.5, 0.5], ["10%", "90%"]);
  const gy = useTransform(my, [-0.5, 0.5], ["10%", "90%"]);
  const glare = useTransform([gx, gy], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.16), transparent 50%)`);

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[25rem] [perspective:1200px]"
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative"
      >
        <div aria-hidden className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.35),transparent_65%)] blur-2xl" />

        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-b from-white/20 via-white/5 to-white/10 p-px shadow-[0_50px_100px_-30px_rgba(30,27,75,0.9)]">
          <div className="relative h-full w-full overflow-hidden rounded-[calc(2rem-1px)] bg-ink-2">
            <img src={portrait} alt="Portrait of Nebiyu Zewge" className="h-full w-full scale-105 object-cover object-top" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-transparent" />
            <motion.div className="pointer-events-none absolute inset-0 mix-blend-overlay" style={{ background: glare }} />
          </div>
        </div>

        <div
          className="absolute -bottom-6 left-1/2 w-[88%] -translate-x-1/2 sm:-left-10 sm:w-auto sm:translate-x-0"
          style={{ transform: "translateZ(60px)" }}
        >
          <div className="animate-float flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-2/85 px-4 py-3 shadow-2xl shadow-black/50 backdrop-blur-xl">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-400 text-white">
              <Briefcase size={18} />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">Currently</p>
              <p className="truncate text-sm font-medium text-white">{current.role}</p>
              <p className="truncate text-xs text-slate-400">{current.company}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const num = parseInt(value, 10);
  const suffix = value.replace(/^\d+/, "");
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, num, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, num]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 pt-16">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30, rotateX: -35 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 800 }}
            className="glass gradient-border rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1"
          >
            <p className="font-display text-5xl font-light tracking-[-0.02em] text-white">
              <CountUp value={s.value} />
            </p>
            <p className="mt-2 text-sm leading-snug text-slate-400">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
