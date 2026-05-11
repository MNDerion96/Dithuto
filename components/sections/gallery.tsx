import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { image } from "@/lib/utils";

const gallery = [
  ["photo-1516321318423-f06f85e504b3", "Digital learning moment"],
  ["photo-1488521787991-ed7bbaae773c", "Learners smiling together"],
  ["photo-1544717305-2782549b5136", "Focused classroom learning"],
  ["photo-1503676382389-4809596d5290", "Library study"],
  ["photo-1577896852618-5a39e3d47c1b", "Teacher guidance"],
  ["photo-1588075592446-265fd1e6e76f", "Collaborative learning"]
];

export function Gallery() {
  return (
    <section className="bg-mist py-20 md:py-32">
      <div className="section-shell">
        <SectionHeading eyebrow="Gallery" title="Moments that feel bright, focused, and full of possibility." />
        <div className="mt-14 grid auto-rows-[260px] gap-4 md:grid-cols-4">
          {gallery.map(([src, alt], index) => (
            <Reveal key={src} delay={index * 0.04} className={index === 0 || index === 4 ? "relative overflow-hidden md:col-span-2 md:row-span-2" : "relative overflow-hidden"}>
              <Image src={image(src)} alt={alt} fill className="object-cover transition duration-700 hover:scale-105" sizes="(min-width: 768px) 25vw, 100vw" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
