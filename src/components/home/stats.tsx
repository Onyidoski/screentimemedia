"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { STATS } from "@/lib/data";
import { EASE } from "@/lib/motion";
import { Reveal } from "@/components/reveal";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      <span className="text-signal">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section className="border-y border-line">
      <div className="grid grid-cols-2 md:grid-cols-4">
        {STATS.map((stat, i) => (
          <Reveal
            key={stat.label}
            delay={i * 0.08}
            className={`border-line overflow-hidden px-6 py-10 md:px-10 md:py-16 ${i % 2 === 1 ? "border-l" : ""} ${
              i > 1 ? "max-md:border-t" : ""
            } ${i > 0 ? "md:border-l" : ""}`}
          >
            <div className="font-display text-5xl font-black leading-none tracking-tight md:text-5xl lg:text-6xl xl:text-7xl">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </div>
            <p className="label mt-4 text-fog">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
