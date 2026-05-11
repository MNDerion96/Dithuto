import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { image } from "@/lib/utils";

export function About() {
  return (
    <section id="about" className="bg-white py-20 md:py-32">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="relative min-h-[520px] overflow-hidden">
          <Image src={image("photo-1577896851231-70ef18881754")} alt="Learners participating in class" fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
          <div className="absolute bottom-0 left-0 right-10 bg-white p-8 shadow-premium">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-royal">Ministry authorised</p>
            <p className="mt-3 text-2xl font-semibold text-navy-950">Registration E5/14/149</p>
          </div>
        </div>
        <div>
          <SectionHeading
            eyebrow="About the school"
            title="Grounded in quality, built for growing minds."
            text="Dithuto serves families in Tlokweng with an English medium education that balances strong academics, personal development, and a warm school culture."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {["Learner-centred care", "English medium instruction", "Structured academic growth", "Respectful school community"].map((item) => (
              <Reveal key={item} className="border-l-2 border-skybrand bg-mist p-6">
                <p className="font-semibold text-navy-950">{item}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
