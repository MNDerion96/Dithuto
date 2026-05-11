import Image from "next/image";
import { ShieldCheck, Sparkles, Users, BookOpen } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { image } from "@/lib/utils";

const reasons = [
  { icon: ShieldCheck, title: "Trusted foundation", text: "A Ministry-authorised school with a stable identity and strong parent confidence." },
  { icon: BookOpen, title: "Purposeful learning", text: "Lessons are designed to build literacy, numeracy, confidence, and independent thinking." },
  { icon: Users, title: "Close community", text: "Families, teachers, and learners are connected through respect and shared expectations." },
  { icon: Sparkles, title: "Premium care", text: "A polished school experience where details, routines, and standards matter." }
];

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 text-white md:py-32">
      <Image src={image("photo-1546410531-bb4caa6b424d")} alt="Teacher helping pupils" fill className="object-cover opacity-20" sizes="100vw" data-parallax />
      <div className="section-shell relative z-10">
        <SectionHeading light eyebrow="Why parents choose Dithuto" title="Confidence, care, and a school culture that feels considered." />
        <div className="mt-14 grid gap-px overflow-hidden bg-white/12 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={index * 0.06} className="bg-navy-950/72 p-8 backdrop-blur">
                <Icon className="h-8 w-8 text-skybrand" />
                <h3 className="mt-8 text-xl font-semibold">{reason.title}</h3>
                <p className="mt-4 leading-7 text-white/68">{reason.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
