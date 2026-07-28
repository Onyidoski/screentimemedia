"use client";

import Link from "next/link";
import { EMAIL, NAV_LINKS, SOCIALS } from "@/lib/data";
import Magnetic from "@/components/magnetic";
import { Clock } from "@/components/timecode";

export default function Footer() {
  const toTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (v: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-line">
      <div className="px-6 py-16 md:px-10 md:py-24">
        <p className="label text-fog">Have a project in mind?</p>
        <Magnetic strength={0.12} className="mt-6 inline-block max-w-full">
          <a
            href={`mailto:${EMAIL}`}
            className="group relative inline-block break-all font-display text-[clamp(1.9rem,7.2vw,6.5rem)] font-black uppercase leading-[0.95] tracking-tight"
          >
            {EMAIL}
            <span className="absolute -bottom-2 left-0 h-[3px] w-full origin-left scale-x-0 bg-signal transition-transform duration-500 ease-out group-hover:scale-x-100" />
          </a>
        </Magnetic>
      </div>

      <div className="grid grid-cols-2 gap-10 border-t border-line px-6 py-12 md:grid-cols-4 md:px-10">
        <div className="flex flex-col gap-3">
          <span className="label mb-2 text-fog">Menu</span>
          <Link href="/" className="label text-bone hover:text-signal">Home</Link>
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="label text-bone hover:text-signal">
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <span className="label mb-2 text-fog">Socials</span>
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="label text-bone hover:text-signal">
              {s.label} ↗
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <span className="label mb-2 text-fog">Studio</span>
          <span className="label text-bone">Available worldwide</span>
          <span className="label text-fog">
            Local · <Clock />
          </span>
        </div>
        <div className="flex flex-col items-start justify-between gap-6 md:items-end">
          <button type="button" onClick={toTop} className="label text-fog transition-colors hover:text-bone">
            Back to top ↑
          </button>
          <span className="font-display text-lg font-black uppercase leading-none md:expanded md:text-2xl">
            Screentime<span className="text-signal">®</span>
          </span>
        </div>
      </div>

      <div className="label flex flex-col gap-2 border-t border-line px-6 py-6 text-fog md:flex-row md:items-center md:justify-between md:px-10">
        <span>© 2026 Screentime Media. All rights reserved.</span>
        <span>Video / Design / Photo / Motion</span>
      </div>
    </footer>
  );
}
