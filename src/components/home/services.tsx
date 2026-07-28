"use client";

import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { SERVICES } from "@/lib/data";
import { Reveal, SplitWords } from "@/components/reveal";

export default function Services() {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 250, damping: 25, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 250, damping: 25, mass: 0.6 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    x.set(e.clientX);
    y.set(e.clientY);
  };

  return (
    <section className="px-6 py-24 md:px-10 md:py-36">
      <div className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
        <div>
          <Reveal>
            <p className="label text-signal">What we do</p>
          </Reveal>
          <h2 className="expanded mt-4 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
            <SplitWords text="Six crafts." />
            <br />
            <span className="hollow">
              <SplitWords text="One standard." delay={0.15} />
            </span>
          </h2>
        </div>
        <Reveal delay={0.2}>
          <p className="max-w-sm text-fog">
            Every discipline is handled in-house by specialists, so the
            edit matches the poster, and the poster matches the feed.
          </p>
        </Reveal>
      </div>

      <div onMouseMove={onMove} onMouseLeave={() => setActive(null)}>
        {SERVICES.map((service, i) => (
          <Reveal key={service.index} delay={i * 0.05}>
            <div
              data-hover
              onMouseEnter={() => setActive(i)}
              className="group grid grid-cols-12 items-baseline gap-4 border-t border-line py-7 transition-colors duration-300 last:border-b hover:bg-coal md:py-9"
            >
              <span className="label col-span-2 text-fog md:col-span-1">{service.index}</span>
              <h3 className="expanded col-span-10 font-display text-2xl font-bold uppercase leading-none tracking-tight transition-all duration-300 group-hover:translate-x-3 group-hover:text-signal md:col-span-5 md:text-5xl">
                {service.name}
              </h3>
              <p className="col-span-10 col-start-3 text-sm leading-relaxed text-fog md:col-span-4 md:col-start-7">
                {service.detail}
              </p>
              <div className="col-span-10 col-start-3 flex flex-wrap gap-2 md:col-span-1 md:col-start-11 md:justify-end">
                {service.tags.map((tag) => (
                  <span key={tag} className="label border border-line px-2 py-1 text-fog md:hidden xl:inline-block">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="col-span-1 col-start-12 hidden justify-self-end text-fog transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-signal md:block">
                ↗
              </span>
            </div>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            key={active}
            className="pointer-events-none fixed left-0 top-0 z-[60] hidden lg:block"
            style={{ x: springX, y: springY, translateX: "-50%", translateY: "-55%" }}
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.35 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SERVICES[active].preview}
              alt=""
              className="h-60 w-80 border border-line object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
