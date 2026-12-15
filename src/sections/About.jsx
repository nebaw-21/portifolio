import { Mail, MapPin, Phone, Users } from "lucide-react";
import { focusAreas, leadership, profile } from "../data/profile";
import { Icon, Reveal, SectionHeading, SpotlightCard } from "../ui/primitives";

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="About"
        title="Engineering trust into"
        highlight="frontier AI."
      />

      <div className="grid gap-5 md:grid-cols-6">
        <Reveal className="md:col-span-4">
          <SpotlightCard tilt={3} className="h-full p-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-indigo-300">Summary</p>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">{profile.summary}</p>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-2">
          <SpotlightCard className="flex h-full flex-col justify-between gap-6 p-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-sky-300">Contact</p>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-indigo-300" />
                <span className="text-slate-200">{profile.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={17} className="mt-0.5 shrink-0 text-indigo-300" />
                <a href={`mailto:${profile.email}`} className="break-all text-slate-200 hover:text-white">
                  {profile.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={17} className="mt-0.5 shrink-0 text-indigo-300" />
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="text-slate-200 hover:text-white">
                  {profile.phone}
                </a>
              </li>
            </ul>
            <p className="rounded-xl bg-emerald-400/10 px-3 py-2 text-xs text-emerald-200 ring-1 ring-emerald-400/20">
              Remote-first · comfortable across time zones
            </p>
          </SpotlightCard>
        </Reveal>

        {focusAreas.map((f, i) => (
          <Reveal key={f.title} delay={0.05 * i} className="md:col-span-3 lg:col-span-3">
            <SpotlightCard className="group h-full p-7">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500/30 to-sky-500/20 text-white ring-1 ring-white/10 transition group-hover:scale-110">
                  <Icon name={f.icon} size={22} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-400">{f.text}</p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}

        <Reveal className="md:col-span-6">
          <SpotlightCard className="flex flex-col items-start gap-5 p-7 sm:flex-row sm:items-center">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-amber-400/30 to-rose-400/20 text-white ring-1 ring-white/10">
              <Users size={22} />
            </span>
            <div className="flex-1">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-200/80">
                Leadership · {leadership.period}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-white">
                {leadership.role}, {leadership.org}
              </h3>
              <p className="mt-1 text-slate-400">{leadership.text}</p>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
