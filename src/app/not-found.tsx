import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <p className="label text-signal">Error · 00:00:00:00</p>
      <h1 className="expanded mt-6 font-display text-[22vw] font-black uppercase leading-[0.8] tracking-tight md:text-[14vw]">
        4<span className="hollow">0</span>4
      </h1>
      <p className="mt-8 max-w-sm text-fog">
        This frame never made it into the timeline. Let’s get you back to the
        good stuff.
      </p>
      <Link
        href="/"
        className="label mt-10 rounded-full border border-line px-8 py-4 text-bone transition-colors hover:border-bone hover:bg-bone hover:text-ink"
      >
        Back to home
      </Link>
    </section>
  );
}
