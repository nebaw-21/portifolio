import { useCallback } from "react";
import { motion } from "framer-motion";
import {
  Boxes, Brain, Code2, Database, FlaskConical, Gauge, Globe, Layers, Sparkles, Terminal,
} from "lucide-react";

const ICONS = { Boxes, Brain, Code2, Database, FlaskConical, Gauge, Globe, Layers, Sparkles, Terminal };

export function Icon({ name, ...props }) {
  const Cmp = ICONS[name] ?? Sparkles;
  return <Cmp {...props} />;
}

export function Reveal({ children, delay = 0, y = 28, className = "", as = "div" }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

/** Card that tracks the cursor to paint a soft spotlight and tilt in 3D (see .spotlight in index.css). */
export function SpotlightCard({ children, className = "", as = "div", tilt = 6, ...rest }) {
  const onMove = useCallback(
    (e) => {
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      if (tilt) {
        const rx = ((y / r.height) - 0.5) * -tilt;
        const ry = ((x / r.width) - 0.5) * tilt;
        el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
      }
    },
    [tilt]
  );
  const onLeave = useCallback((e) => {
    e.currentTarget.style.transform = "";
  }, []);
  const Tag = as;
  return (
    <Tag
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`spotlight glass rounded-3xl transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-white/20 hover:shadow-[0_30px_60px_-25px_rgba(79,70,229,0.55)] ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({ eyebrow, title, highlight, subtitle, center = false }) {
  return (
    <Reveal className={`mb-14 ${center ? "text-center mx-auto" : ""} max-w-3xl`}>
      <p className={`text-xs font-medium tracking-[0.3em] uppercase text-slate-400 flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span className="h-px w-10 bg-gradient-to-r from-indigo-400 to-sky-400" />
        {eyebrow}
      </p>
      <h2 className="mt-5 font-display text-4xl md:text-[3.4rem] md:leading-[1.05] font-semibold tracking-[-0.01em] text-white">
        {title} {highlight && <span className="font-serif font-normal italic tracking-normal text-gradient pr-1">{highlight}</span>}
      </h2>
      {subtitle && <p className="mt-4 text-slate-400 text-lg leading-relaxed">{subtitle}</p>}
    </Reveal>
  );
}

export function Tag({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300">
      {children}
    </span>
  );
}

/** Fixed, decorative background: aurora blobs + fading grid + noise. */
export function Background() {
  return (
    <div aria-hidden className="noise pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 -left-32 h-[38rem] w-[38rem] rounded-full bg-indigo-600/20 blur-[140px] animate-aurora" />
      <div className="absolute top-1/3 -right-40 h-[34rem] w-[34rem] rounded-full bg-sky-500/15 blur-[120px] animate-aurora [animation-delay:-6s]" />
      <div className="absolute -bottom-40 left-1/4 h-[30rem] w-[30rem] rounded-full bg-amber-400/[0.07] blur-[120px] animate-aurora [animation-delay:-12s]" />
    </div>
  );
}
