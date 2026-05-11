import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  text,
  light,
  className
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <p
        className={cn(
          "mb-4 text-xs font-bold uppercase tracking-[0.24em]",
          light ? "text-skybrand" : "text-royal"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-serif text-4xl leading-tight text-balance md:text-6xl",
          light ? "text-white" : "text-navy-950"
        )}
      >
        {title}
      </h2>
      {text ? (
        <p className={cn("mt-6 text-lg leading-8", light ? "text-white/76" : "text-slate-600")}>
          {text}
        </p>
      ) : null}
    </Reveal>
  );
}
