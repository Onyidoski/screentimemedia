import Link from "next/link";
import { FEATURED } from "@/lib/data";
import { Reveal, SplitWords } from "@/components/reveal";
import WorkCard from "@/components/work-card";

export default function FeaturedWork() {
  const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

  return (
    <section className="px-6 py-24 md:px-10 md:py-36">
      <div className="mb-14 flex items-end justify-between gap-6 md:mb-20">
        <div>
          <Reveal>
            <p className="label text-signal">Selected work</p>
          </Reveal>
          <h2 className="expanded mt-4 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
            <SplitWords text="Work that" />
            <br />
            <span className="hollow">
              <SplitWords text="held the screen" delay={0.15} />
            </span>
          </h2>
        </div>
        <Reveal delay={0.2}>
          <Link href="/work" className="label hidden shrink-0 text-fog transition-colors hover:text-signal md:block">
            All work ↗
          </Link>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-12 md:gap-y-24">
        {FEATURED.map((project, i) => (
          <Reveal key={project.slug} className={spans[i % spans.length]} delay={(i % 2) * 0.12}>
            <WorkCard project={project} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16 md:hidden">
        <Link href="/work" className="label text-fog transition-colors hover:text-signal">
          All work ↗
        </Link>
      </Reveal>
    </section>
  );
}
