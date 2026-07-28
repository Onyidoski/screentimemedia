"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { EMAIL, NAV_LINKS, SOCIALS } from "@/lib/data";
import { EASE_SNAP } from "@/lib/motion";
import Magnetic from "@/components/magnetic";
import { Clock } from "@/components/timecode";

const MENU_LINKS = [
  { href: "/", label: "Home" },
  ...NAV_LINKS,
];

function Wordmark() {
  return (
    <Link href="/" className="expanded font-display text-lg font-black uppercase leading-none tracking-tight md:text-xl">
      Screentime<span className="text-signal">®</span>
    </Link>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-colors duration-500 ${
          scrolled && !open ? "border-b border-line bg-ink/85 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-6 md:h-20 md:px-10">
          <Wordmark />
          <div className="flex items-center gap-8">
            <nav className="hidden items-center gap-8 md:flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`label transition-colors hover:text-signal ${
                    pathname.startsWith(link.href) ? "text-signal" : "text-fog"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Magnetic strength={0.25}>
                <Link
                  href="/contact"
                  className="label rounded-full border border-line px-5 py-2.5 text-bone transition-colors duration-300 hover:border-bone hover:bg-bone hover:text-ink"
                >
                  Start a project
                </Link>
              </Magnetic>
            </nav>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              className="label flex items-center gap-3 text-bone md:hidden"
            >
              {open ? "Close" : "Menu"}
              <span className="relative block h-2.5 w-6">
                <span
                  className={`absolute left-0 top-0 h-px w-full bg-bone transition-transform duration-300 ${
                    open ? "translate-y-1 rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-full bg-bone transition-transform duration-300 ${
                    open ? "-translate-y-1 -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[78] flex flex-col justify-between bg-coal px-6 pb-8 pt-28"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: EASE_SNAP }}
          >
            <nav className="flex flex-col">
              {MENU_LINKS.map((link, i) => (
                <div key={link.href} className="overflow-hidden border-b border-line">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.7, ease: EASE_SNAP, delay: 0.15 + i * 0.07 }}
                  >
                    <Link
                      href={link.href}
                      className="group flex items-baseline justify-between py-4"
                      onClick={() => setOpen(false)}
                    >
                      <span className="expanded font-display text-5xl font-black uppercase leading-none tracking-tight transition-colors group-hover:text-signal">
                        {link.label}
                      </span>
                      <span className="label text-fog">0{i + 1}</span>
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <motion.div
              className="flex flex-col gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
            >
              <a href={`mailto:${EMAIL}`} className="label text-bone hover:text-signal">
                {EMAIL}
              </a>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="label text-fog hover:text-bone">
                    {s.label} ↗
                  </a>
                ))}
              </div>
              <div className="label flex justify-between text-fog">
                <span>LOCAL TIME</span>
                <Clock />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
