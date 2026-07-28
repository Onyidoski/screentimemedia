"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";
import FilmStrip from "@/components/film-strip";
import ShowreelBadge from "@/components/showreel-badge";
import { LiveTimecode } from "@/components/timecode";

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
      <motion.span
        className="block will-change-transform"
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col justify-end">
      <div className="label flex items-center justify-between px-6 pt-24 text-fog md:px-10 md:pt-28">
        <span>Media agency · Est. 2019</span>
        <span className="hidden md:block">Video / Design / Photo / Motion</span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 animate-blink rounded-full bg-signal" />
          Available worldwide
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center px-6 py-14 md:px-10">
        <h1 className="expanded font-display text-[15vw] font-black uppercase leading-[0.82] tracking-[-0.02em] md:text-[15.5vw]">
          <Line delay={0.1}>Screen</Line>
          <Line delay={0.22}>
            Time<span className="align-top text-[0.35em] text-signal">®</span>
          </Line>
          <Line delay={0.34}>
            <span className="hollow">Media</span>
          </Line>
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:mt-14 md:flex-row md:items-end md:justify-between">
          <motion.p
            className="max-w-md text-base leading-relaxed text-fog md:text-lg"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
          >
            We cut, shoot, design and animate stories people actually watch.
            For brands, artists and creators who refuse to be skipped.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
            className="self-start md:self-auto"
          >
            <ShowreelBadge />
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
      >
        <FilmStrip />
        <div className="label flex items-center justify-between px-6 py-4 text-fog md:px-10">
          <span className="tabular-nums">
            Showreel.tc <LiveTimecode />
          </span>
          <span className="flex items-center gap-3">
            Scroll
            <span className="block h-8 w-px animate-scroll-line bg-bone" />
          </span>
        </div>
      </motion.div>
    </section>
  );
}
