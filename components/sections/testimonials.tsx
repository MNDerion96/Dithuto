import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const testimonials = [
  {
    quote: "Dithuto gives our child confidence. The school feels caring, organised, and serious about quality.",
    name: "Parent"
  },
  {
    quote: "The teachers know the learners and encourage them to speak, read, and try again with confidence.",
    name: "Parent"
  },
  {
    quote: "We value the discipline, communication, and warm school environment at Dithuto.",
    name: "Parent"
  }
];

export function Testimonials() {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="section-shell">
        <SectionHeading eyebrow="Testimonials" title="Trusted by families who want a thoughtful school home." />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.quote} delay={index * 0.08} className="bg-mist p-8">
              <Quote className="h-9 w-9 text-skybrand" />
              <p className="mt-8 text-xl leading-9 text-navy-950">"{item.quote}"</p>
              <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-royal">{item.name}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
