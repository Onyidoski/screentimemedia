"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROCESS } from "@/lib/data";
import { EASE } from "@/lib/motion";
import { Reveal, SplitWords } from "@/components/reveal";

export default function Process() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="px-6 py-24 md:px-10 md:py-36">
      <div className="grid gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <Reveal>
            <p className="label text-signal">How we work</p>
          </Reveal>
          <h2 className="expanded mt-4 font-display text-3xl font-black uppercase leading-[0.95] tracking-tight md:text-5xl lg:text-6xl">
            <SplitWords text="No chaos," />
            <br />
            <span className="hollow">
              <SplitWords text="only craft" delay={0.15} />
            </span>
          </h2>
          <Reveal delay={0.25}>
            <p className="mt-6 max-w-xs text-fog">
              A process tight enough to trust, loose enough to make something
              nobody has seen before.
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-8">
          {PROCESS.map((step, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={step.index} delay={i * 0.06}>
                <div className="border-t border-line last:border-b">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-baseline justify-between gap-6 py-7 text-left"
                  >
                    <span className="flex items-baseline gap-6 md:gap-10">
                      <span className={`label transition-colors ${isOpen ? "text-signal" : "text-fog"}`}>
                        {step.index}
                      </span>
                      <span
                        className={`expanded font-display text-3xl font-bold uppercase leading-none tracking-tight transition-colors md:text-5xl ${
                          isOpen ? "text-bone" : "text-fog group-hover:text-bone"
                        }`}
                      >
                        {step.name}
                      </span>
                    </span>
                    <span
                      className={`label transition-transform duration-300 ${isOpen ? "rotate-45 text-signal" : "text-fog"}`}
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-8 pl-[3.25rem] leading-relaxed text-fog md:pl-[5.5rem]">
                          {step.body}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
