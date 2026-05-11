import { Eye, GraduationCap, HeartHandshake } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const cards = [
  {
    icon: Eye,
    title: "Vision",
    text: "To keep the interest of the learner at heart while building skills that meet high quality education needs."
  },
  {
    icon: GraduationCap,
    title: "Mission",
    text: "To deliver purposeful English medium learning that develops confidence, discipline, curiosity, and readiness for the future."
  },
  {
    icon: HeartHandshake,
    title: "Motto",
    text: "Where Quality Matters Most."
  }
];

export function VisionMission() {
  return (
    <section className="bg-mist py-20 md:py-32">
      <div className="section-shell">
        <SectionHeading eyebrow="Vision & mission" title="A clear promise to every family." text="Education at Dithuto is guided by the conviction that quality is practical, personal, and visible in the daily life of each child." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delay={index * 0.08} className="group bg-white p-8 shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-premium">
                <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-blue-radial text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-8 font-serif text-3xl text-navy-950">{card.title}</h3>
                <p className="mt-5 leading-8 text-slate-600">{card.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
