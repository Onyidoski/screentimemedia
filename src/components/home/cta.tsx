import Link from "next/link";
import Magnetic from "@/components/magnetic";
import { Reveal, SplitWords } from "@/components/reveal";

export default function Cta() {
  return (
    <section className="px-6 py-28 text-center md:px-10 md:py-44">
      <Reveal>
        <p className="label text-signal">Next step</p>
      </Reveal>
      <h2 className="expanded mx-auto mt-6 max-w-6xl font-display text-[9vw] font-black uppercase leading-[0.9] tracking-tight md:text-[7.5vw]">
        <SplitWords text="Let’s make something" />
        <br />
        <span className="hollow">
          <SplitWords text="people actually watch" delay={0.2} />
        </span>
      </h2>
      <Reveal delay={0.35}>
        <Magnetic strength={0.3} className="mt-14 inline-block">
          <Link
            href="/contact"
            className="label inline-block rounded-full border border-bone px-10 py-5 text-bone transition-colors duration-300 hover:border-signal hover:bg-signal hover:text-ink"
          >
            Start a project ↗
          </Link>
        </Magnetic>
      </Reveal>
    </section>
  );
}
