import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { image } from "@/lib/utils";

const experiences = ["Kind classrooms", "Confident communication", "Guided independence", "Respectful friendships"];

export function StudentExperience() {
  return (
    <section className="bg-mist py-20 md:py-32">
      <div className="section-shell grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading eyebrow="Student experience" title="Every learner should feel known, capable, and proud." text="The daily rhythm at Dithuto is designed to help children arrive with confidence, learn with purpose, and leave school with a stronger sense of who they are becoming." />
          <div className="mt-10 space-y-4">
            {experiences.map((item, index) => (
              <Reveal key={item} delay={index * 0.06} className="flex items-center gap-5 border-b border-slate-200 pb-4">
                <span className="font-serif text-3xl text-skybrand">0{index + 1}</span>
                <span className="text-lg font-semibold text-navy-950">{item}</span>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="grid grid-cols-2 gap-4">
          <div className="relative h-[520px] overflow-hidden">
            <Image src={image("photo-1497633762265-9d179a990aa6")} alt="School books and learning materials" fill className="object-cover" sizes="50vw" />
          </div>
          <div className="space-y-4 pt-16">
            <div className="relative h-64 overflow-hidden">
              <Image src={image("photo-1503676260728-1c00da094a0b")} alt="Learner in a library" fill className="object-cover" sizes="50vw" />
            </div>
            <div className="bg-navy-950 p-7 text-white">
              <p className="font-serif text-4xl">Quality</p>
              <p className="mt-3 text-sm leading-6 text-white/70">A motto made visible through the school day.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
