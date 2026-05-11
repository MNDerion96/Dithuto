"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button-link";
import { image } from "@/lib/utils";
import { SiteSettings } from "@/lib/content";

export function Hero({ settings }: { settings: SiteSettings }) {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-navy-950 text-white">
      <Image
        src={image("photo-1509062522246-3755977927d7", "auto=format&fit=crop&w=2200&q=88")}
        alt="Students learning in a bright classroom"
        fill
        priority
        className="object-cover opacity-70"
        sizes="100vw"
        data-parallax
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/70 to-navy-950/12" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-navy-950 to-transparent" />

      <div className="section-shell relative z-10 flex min-h-screen items-end pb-16 pt-32 md:pb-24">
        <div className="grid w-full items-end gap-10 lg:grid-cols-[1fr_300px]">
          <div className="max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-8 inline-flex items-center gap-4 rounded-full border border-white/20 bg-white/10 py-2 pl-2 pr-5 backdrop-blur"
            >
              <span className="relative h-12 w-12 overflow-hidden rounded-full bg-white p-1">
                <Image src="/brand/dithuto-logo.jpg" alt="Dithuto crest" fill sizes="48px" className="object-contain" />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-white/86">{settings.motto}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-5xl leading-[0.96] text-balance md:text-7xl lg:text-8xl"
            >
              {settings.heroTitle}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28 }}
              className="mt-8 max-w-2xl text-lg leading-8 text-white/78 md:text-xl"
            >
              {settings.heroText}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <ButtonLink href="#admissions" variant="light">Begin Admissions</ButtonLink>
              <ButtonLink href="#about" variant="outline">Discover Dithuto</ButtonLink>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden border-l border-white/18 pl-8 lg:block"
          >
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-skybrand">Established</p>
            <p className="mt-3 font-serif text-6xl">2014</p>
            <p className="mt-4 text-sm leading-7 text-white/70">Authorised by the Ministry of Education, registration E5/14/149.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
