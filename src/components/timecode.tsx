"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

/** Running 24fps timecode, like a playback counter. */
export function LiveTimecode({ className }: { className?: string }) {
  const [tc, setTc] = useState("00:00:00:00");

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const el = (t - start) / 1000;
      setTc(
        `${pad(Math.floor(el / 3600))}:${pad(Math.floor(el / 60) % 60)}:${pad(
          Math.floor(el) % 60
        )}:${pad(Math.floor((el % 1) * 24))}`
      );
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      {tc}
    </span>
  );
}

/** Real local clock, HH:MM:SS. */
export function Clock({ className }: { className?: string }) {
  const [now, setNow] = useState("");

  useEffect(() => {
    const update = () =>
      setNow(new Date().toLocaleTimeString("en-GB", { hour12: false }));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      {now || "00:00:00"}
    </span>
  );
}
