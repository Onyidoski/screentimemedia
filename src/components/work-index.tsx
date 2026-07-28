"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORIES, PROJECTS, type Category } from "@/lib/data";
import { EASE } from "@/lib/motion";
import WorkCard from "@/components/work-card";

type Filter = "All" | Category;

export default function WorkIndex() {
  const [filter, setFilter] = useState<Filter>("All");

  const filtered =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const countFor = (f: Filter) =>
    f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length;

  const filters: Filter[] = ["All", ...CATEGORIES];

  return (
    <section className="px-6 pb-24 pt-32 md:px-10 md:pb-36 md:pt-44">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="expanded font-display text-[12vw] font-black uppercase leading-[0.85] tracking-tight md:text-[9vw]">
          All<span className="hollow"> Work</span>
        </h1>
        <p className="label pb-3 text-fog">
          {String(filtered.length).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")} projects
        </p>
      </div>

      <div className="mt-12 flex flex-wrap gap-2 border-t border-line pt-6 md:mt-16">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`label rounded-full border px-4 py-2 transition-colors duration-300 ${
              filter === f
                ? "border-bone bg-bone text-ink"
                : "border-line text-fog hover:border-fog hover:text-bone"
            }`}
          >
            {f} <span className={filter === f ? "text-signal" : "text-signal/70"}>({countFor(f)})</span>
          </button>
        ))}
      </div>

      <motion.div layout className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:mt-20 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <WorkCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
