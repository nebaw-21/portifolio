import {
  SiApacheairflow, SiApachekafka, SiApachespark, SiArgo, SiDjango, SiDocker, SiFastapi, SiHelm,
  SiKeycloak, SiKubernetes, SiLangchain, SiMlflow, SiMongodb, SiNextdotjs, SiPostgresql, SiPython,
  SiPytorch, SiReact, SiTensorflow, SiTypescript,
} from "react-icons/si";
import { marquee } from "../data/profile";

const LOGOS = {
  SiApacheairflow, SiApachekafka, SiApachespark, SiArgo, SiDjango, SiDocker, SiFastapi, SiHelm,
  SiKeycloak, SiKubernetes, SiLangchain, SiMlflow, SiMongodb, SiNextdotjs, SiPostgresql, SiPython,
  SiPytorch, SiReact, SiTensorflow, SiTypescript,
};

export default function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <section aria-label="Technologies" className="relative py-16">
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
          {row.map(([icon, name], i) => {
            const L = LOGOS[icon];
            return (
              <div key={i} className="flex items-center gap-3 text-slate-500 transition-colors hover:text-white">
                {L && <L size={26} />}
                <span className="font-display text-lg font-medium whitespace-nowrap">{name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
