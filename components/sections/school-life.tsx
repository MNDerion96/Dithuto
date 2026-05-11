import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { image } from "@/lib/utils";

const life = [
  { title: "Assembly & belonging", img: "photo-1524995997946-a1c2e315a42f" },
  { title: "Play, sport & movement", img: "photo-1569447891824-7a1758aa73a2" },
  { title: "Reading culture", img: "photo-1512820790803-83ca734da794" }
];

export function SchoolLife() {
  return (
    <section id="life" className="bg-white py-20 md:py-32">
      <div className="section-shell">
        <SectionHeading eyebrow="School life" title="A balanced school day with room to learn, lead, and belong." />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {life.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08} className="group relative min-h-[460px] overflow-hidden bg-navy-950">
              <Image src={image(item.img)} alt={item.title} fill className="object-cover opacity-82 transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-skybrand">0{index + 1}</p>
                <h3 className="mt-4 font-serif text-3xl">{item.title}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
