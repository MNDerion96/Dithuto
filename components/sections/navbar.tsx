"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  ["About", "#about"],
  ["Academics", "#academics"],
  ["School Life", "#life"],
  ["Calendar", "#calendar"],
  ["Facilities", "#facilities"],
  ["Admissions", "#admissions"],
  ["Contact", "#contact"]
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "glass-nav" : "bg-transparent"
      )}
    >
      <nav className="section-shell flex h-20 items-center justify-between text-white">
        <Link href="#home" className="flex items-center gap-3">
          <span className="relative h-12 w-12 overflow-hidden rounded-full bg-white p-1 shadow-soft">
            <Image src="/brand/dithuto-logo.jpg" alt="Dithuto English Medium School crest" fill sizes="48px" className="object-contain" priority />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-bold uppercase tracking-[0.18em]">Dithuto</span>
            <span className="block text-xs text-white/78">English Medium School</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {navItems.map(([label, href]) => (
            <Link key={label} href={href} className="luxury-link text-xs font-bold uppercase tracking-[0.2em] text-white/86">
              {label}
            </Link>
          ))}
        </div>

        <Link href="#admissions" className="hidden rounded-sm border border-white/30 px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:border-skybrand hover:bg-skybrand lg:inline-flex">
          Apply
        </Link>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/30 text-white lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="border-t border-white/10 bg-navy-950/96 px-5 py-8 text-white backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-lg flex-col gap-5">
              {navItems.map(([label, href]) => (
                <Link key={label} href={href} onClick={() => setOpen(false)} className="text-lg font-semibold">
                  {label}
                </Link>
              ))}
              <Link href="#admissions" onClick={() => setOpen(false)} className="mt-3 rounded-sm bg-skybrand px-5 py-4 text-center text-sm font-bold uppercase tracking-[0.18em]">
                Admissions
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
