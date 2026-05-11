import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { image } from "@/lib/utils";
import { submitEnquiryAction } from "@/lib/actions";
import { SiteSettings } from "@/lib/content";

export function Contact({ settings }: { settings: SiteSettings }) {
  const contacts = [
    { icon: MapPin, label: "Location", value: settings.address },
    { icon: Phone, label: "Phone", value: settings.phone },
    { icon: Mail, label: "Email", value: settings.email }
  ];

  return (
    <section id="contact" className="bg-white py-20 md:py-32">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading eyebrow="Contact" title="Speak with Dithuto English Medium School." text="For admissions, office enquiries, or school information, contact the administration team in Tlokweng." />
          <div className="mt-10 space-y-5">
            {contacts.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.label} delay={index * 0.06} className="flex gap-5 border-b border-slate-200 pb-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-mist text-royal">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{item.label}</span>
                    <span className="mt-1 block text-lg font-semibold text-navy-950">{item.value}</span>
                  </span>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href={`mailto:${settings.email}`}>Email school</ButtonLink>
            <ButtonLink href={`tel:+267${settings.phone.replace(/\s/g, "")}`} variant="primary">Call office</ButtonLink>
          </div>
        </div>
        <Reveal className="bg-mist p-6 shadow-premium md:p-8">
          <form action={submitEnquiryAction} className="grid gap-5">
            <h3 className="font-serif text-4xl text-navy-950">Send an enquiry</h3>
            <select name="type" className="border border-slate-200 bg-white px-4 py-3">
              <option>Admissions</option>
              <option>Contact</option>
            </select>
            <div className="grid gap-5 sm:grid-cols-2">
              <input required name="name" placeholder="Name" className="border border-slate-200 bg-white px-4 py-3" />
              <input required name="phone" placeholder="Phone" className="border border-slate-200 bg-white px-4 py-3" />
            </div>
            <input required type="email" name="email" placeholder="Email" className="border border-slate-200 bg-white px-4 py-3" />
            <textarea required name="message" placeholder="Message" rows={5} className="border border-slate-200 bg-white px-4 py-3" />
            <button className="bg-navy-950 px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:bg-royal">Submit enquiry</button>
          </form>
          <div className="relative mt-8 min-h-[240px] overflow-hidden bg-navy-950">
            <Image src={image("photo-1606761568499-6d2451b23c66", "auto=format&fit=crop&w=1600&q=88")} alt="School building corridor" fill className="object-cover opacity-82" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
