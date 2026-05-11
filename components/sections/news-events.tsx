import { CalendarDays } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { UpdateItem, formatDate } from "@/lib/content";

export function NewsEvents({ updates }: { updates: UpdateItem[] }) {
  const latest = updates
    .filter((update) => update.published)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  return (
    <section className="bg-navy-950 py-20 text-white md:py-32">
      <div className="section-shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading light eyebrow="News & events" title="The school year, thoughtfully in motion." />
          <p className="max-w-md leading-8 text-white/68">Fresh updates from the school office, admissions team, and learning community.</p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden bg-white/12">
          {latest.map((update, index) => (
            <Reveal key={update.id} delay={index * 0.06} className="grid gap-6 bg-navy-950/80 p-8 md:grid-cols-[220px_1fr] md:items-center">
              <div className="flex items-center gap-4 text-skybrand">
                <CalendarDays className="h-6 w-6" />
                <span className="text-xs font-bold uppercase tracking-[0.22em]">{formatDate(update.date)}</span>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-skybrand">{update.category}</p>
                <h3 className="mt-2 font-serif text-3xl">{update.title}</h3>
                <p className="mt-3 leading-7 text-white/68">{update.summary}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
