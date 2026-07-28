"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_SNAP } from "@/lib/motion";

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const duration = 1500;
    let raf = 0;

    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDone(true);
        document.body.style.overflow = "";
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-6 pb-8 pt-6 md:px-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE_SNAP }}
        >
          <div className="label flex items-center justify-between text-fog">
            <span>SCREENTIME MEDIA®</span>
            <span className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 animate-blink rounded-full bg-signal" />
              REC
            </span>
          </div>
          <div className="flex items-end justify-between gap-6">
            <p className="label pb-3 text-fog">LOADING SHOWREEL</p>
            <span className="expanded font-display text-[24vw] font-black leading-[0.8] tabular-nums md:text-[17vw]">
              {count}
            </span>
          </div>
          <div className="h-px w-full bg-line">
            <div className="h-px origin-left bg-signal" style={{ transform: `scaleX(${count / 100})` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
