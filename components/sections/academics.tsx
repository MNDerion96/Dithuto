import Image from "next/image";
import { Calculator, Languages, Microscope, Palette } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { image } from "@/lib/utils";

const academicAreas = [
  { icon: Languages, title: "Language confidence", text: "English medium instruction with careful attention to expression, reading, and vocabulary." },
  { icon: Calculator, title: "Mathematical thinking", text: "Structured numeracy foundations that help learners solve, reason, and explain." },
  { icon: Microscope, title: "Discovery learning", text: "Curiosity-led classroom moments that invite children to observe, question, and explore." },
  { icon: Palette, title: "Creative development", text: "Artistic and cultural experiences that develop self-expression and presentation." }
];

export function Academics() {
  return (
    <section id="academics" className="bg-white py-20 md:py-32">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeading eyebrow="Academic excellence" title="A bright, disciplined path toward lifelong learning." text="Dithuto's academic environment combines high expectations with patient teaching, giving learners the foundation to progress with confidence." />
          <Reveal className="relative min-h-[420px] overflow-hidden">
            <Image src={image("photo-1588072432836-e10032774350")} alt="Children reading and writing together" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {academicAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <Reveal key={area.title} delay={index * 0.06} className="border border-slate-200 p-7 transition duration-300 hover:border-skybrand hover:shadow-soft">
                <Icon className="h-7 w-7 text-royal" />
                <h3 className="mt-7 text-xl font-semibold text-navy-950">{area.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{area.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
