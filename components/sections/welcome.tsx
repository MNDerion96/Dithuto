import { Reveal } from "@/components/ui/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { SiteSettings } from "@/lib/content";

const stats = [
  { value: 2014, label: "Year founded" },
  { value: 3, suffix: "+", label: "Core values: care, skill, quality" },
  { value: 149, label: "Education registration reference" }
];

export function Welcome({ settings }: { settings: SiteSettings }) {
  return (
    <section className="bg-navy-950 py-20 text-white md:py-28">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.75fr_1fr] lg:items-end">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-skybrand">Welcome</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">{settings.welcomeTitle}</h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="text-xl leading-9 text-white/76">
            {settings.welcomeText}
          </p>
        </Reveal>
      </div>
      <div className="section-shell mt-16 grid gap-px overflow-hidden bg-white/12 md:grid-cols-3">
        {stats.map((stat) => (
          <Reveal key={stat.label} className="bg-white/[0.06] p-8">
            <p className="font-serif text-5xl text-white">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-3 text-sm uppercase tracking-[0.18em] text-white/62">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
