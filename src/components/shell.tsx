"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import Cursor from "@/components/cursor";
import Footer from "@/components/footer";
import Grain from "@/components/grain";
import Nav from "@/components/nav";
import Preloader from "@/components/preloader";

declare global {
  interface Window {
    __lenis?: Lenis | null;
  }
}

export default function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    window.__lenis = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return (
    <>
      <Preloader />
      <Cursor />
      <Nav />
      <main>{children}</main>
      <Footer />
      <Grain />
    </>
  );
}
