import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const links = [
  ["About", "#about"],
  ["Academics", "#academics"],
  ["School Life", "#life"],
  ["Admissions", "#admissions"],
  ["Contact", "#contact"]
];

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="section-shell py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-4">
              <span className="relative h-20 w-20 overflow-hidden rounded-full bg-white p-2">
                <Image src="/brand/dithuto-logo.jpg" alt="Dithuto English Medium School crest" fill sizes="80px" className="object-contain" />
              </span>
              <div>
                <p className="font-serif text-3xl">Dithuto English Medium School</p>
                <p className="mt-2 text-sm text-skybrand">Where Quality Matters Most</p>
              </div>
            </div>
            <p className="mt-8 max-w-xl leading-8 text-white/68">Opened in January 2014 and authorised by the Ministry of Education, Dithuto serves learners in Tlokweng with quality English medium education.</p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-skybrand">Explore</h3>
            <div className="mt-6 grid gap-3">
              {links.map(([label, href]) => (
                <Link key={label} href={href} className="text-white/72 transition hover:text-white">
                  {label}
                </Link>
              ))}
              <Link href="/calendar" className="text-white/72 transition hover:text-white">Calendar</Link>
              <Link href="/facilities" className="text-white/72 transition hover:text-white">Facility bookings</Link>
              <Link href="/admin/login" className="text-white/72 transition hover:text-white">Admin</Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-skybrand">Contact</h3>
            <div className="mt-6 space-y-4 text-white/72">
              <p className="flex gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0 text-skybrand" />P O Box 301260, Tlokweng, Botswana</p>
              <p className="flex gap-3"><Phone className="mt-1 h-4 w-4 shrink-0 text-skybrand" />391 0194</p>
              <p className="flex gap-3"><Mail className="mt-1 h-4 w-4 shrink-0 text-skybrand" />admin@dithuto.co.bw</p>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/12 pt-8 text-sm text-white/52 md:flex-row md:items-center md:justify-between">
          <p>Copyright {new Date().getFullYear()} Dithuto English Medium School. All rights reserved.</p>
          <Link
            href="https://mbatshintopo-is-a-dev.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            Web Design & Development by M.i.D
          </Link>
          <p>Ministry of Education Registration E5/14/149</p>
        </div>
      </div>
    </footer>
  );
}
