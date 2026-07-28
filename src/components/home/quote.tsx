import { QUOTE } from "@/lib/data";
import { Reveal, SplitWords } from "@/components/reveal";

export default function Quote() {
  return (
    <section className="border-y border-line bg-coal px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <span className="expanded font-display text-7xl font-black leading-none text-signal">“</span>
        </Reveal>
        <blockquote className="expanded mt-2 font-display text-3xl font-bold leading-[1.15] tracking-tight md:text-5xl">
          <SplitWords text={QUOTE.text} stagger={0.02} />
        </blockquote>
        <Reveal delay={0.3}>
          <p className="label mt-10 text-fog">
            {QUOTE.name}, <span className="text-signal">{QUOTE.role}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
