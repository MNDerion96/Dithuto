import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { image } from "@/lib/utils";

export function Admissions() {
  return (
    <section id="admissions" className="relative overflow-hidden bg-navy-950 py-24 text-white md:py-36">
      <Image src={image("photo-1571260899304-425eee4c7efc", "auto=format&fit=crop&w=2200&q=86")} alt="Students walking on campus" fill className="object-cover opacity-38" sizes="100vw" data-parallax />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/84 to-royal/45" />
      <div className="section-shell relative z-10 grid gap-12 lg:grid-cols-[1fr_0.72fr] lg:items-center">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-skybrand">Admissions</p>
          <h2 className="mt-5 max-w-4xl font-serif text-5xl leading-tight text-balance md:text-7xl">Begin a school journey shaped by quality.</h2>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/76">Families are invited to connect with the school office for admissions guidance, school information, and next steps for enrolment.</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="#contact" variant="light">Send Enquiry</ButtonLink>
            <ButtonLink href="tel:+2673910194" variant="outline">Call 391 0194</ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.12} className="bg-white p-8 text-navy-950 shadow-premium">
          <h3 className="font-serif text-3xl">Admissions steps</h3>
          <ol className="mt-8 space-y-6">
            {["Contact the school office", "Schedule a visit or consultation", "Submit learner information", "Confirm placement and start date"].map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-skybrand text-sm font-bold text-white">{index + 1}</span>
                <span className="pt-1 font-semibold">{step}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
