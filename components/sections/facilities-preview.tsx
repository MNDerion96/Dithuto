import Image from "next/image";
import { Building2, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Facility } from "@/lib/content";
import { image } from "@/lib/utils";

export function FacilitiesPreview({ facilities }: { facilities: Facility[] }) {
  return (
    <section id="facilities" className="relative overflow-hidden bg-navy-950 py-20 text-white md:py-32">
      <Image src={image("photo-1523050854058-8df90110c9f1", "auto=format&fit=crop&w=2200&q=86")} alt="School campus facilities" fill className="object-cover opacity-25" sizes="100vw" data-parallax />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-royal/30" />
      <div className="section-shell relative z-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading light eyebrow="Facility hire" title="Book school spaces for suitable community use." text="The public can request selected school facilities for sport, meetings, training, and family-friendly activities." />
          <ButtonLink href="/facilities" variant="light">Book a facility</ButtonLink>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {facilities.filter((facility) => facility.available).slice(0, 3).map((facility, index) => (
            <Reveal key={facility.id} delay={index * 0.06} className="bg-white/10 p-7 backdrop-blur transition hover:bg-white/16">
              <Building2 className="h-7 w-7 text-skybrand" />
              <h3 className="mt-7 font-serif text-3xl">{facility.name}</h3>
              <p className="mt-4 leading-7 text-white/68">{facility.description}</p>
              <p className="mt-6 flex gap-2 text-sm text-white/80"><Users className="h-4 w-4 text-skybrand" />{facility.capacity}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
