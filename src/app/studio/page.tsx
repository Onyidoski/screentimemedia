import type { Metadata } from "next";
import FilmStrip from "@/components/film-strip";
import Stats from "@/components/home/stats";
import Cta from "@/components/home/cta";
import { Reveal, SplitWords } from "@/components/reveal";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "ScreenTime Media is a compact team of editors, shooters and designers. Flat is honest, motion is meaning, deadlines are creative constraints.",
};

const PRINCIPLES = [
  {
    index: "01",
    name: "Every frame earns its place",
    body: "If a shot, a word or a pixel doesn’t move the story, it gets cut. Taste is mostly deletion.",
  },
  {
    index: "02",
    name: "Flat is honest",
    body: "No decorative gloss, no effects for effect’s sake. Strong type, real texture, deliberate color.",
  },
  {
    index: "03",
    name: "Deadlines are creative",
    body: "Constraints make decisions. We ship on schedule because momentum is part of the work.",
  },
];

export default function StudioPage() {
  return (
    <>
      <section className="px-6 pt-32 md:px-10 md:pt-44">
        <Reveal>
          <p className="label text-signal">The studio</p>
        </Reveal>
        <h1 className="expanded mt-4 font-display text-[11vw] font-black uppercase leading-[0.85] tracking-tight md:text-[8.5vw]">
          <SplitWords text="Small team," />
          <br />
          <span className="hollow">
            <SplitWords text="heavy output" delay={0.15} />
          </span>
        </h1>
        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5 md:col-start-7">
            <p className="text-lg leading-relaxed text-fog">
              ScreenTime Media is a compact crew of editors, shooters and
              designers who have worked together since 2019. We stay small on
              purpose. Every project gets the people whose names are on the
              door, not a rotating bench.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-fog">
              Our clients are brands, artists and creators who measure work in
              watch-time and recognition, not deliverables checked off a list.
            </p>
          </Reveal>
        </div>
      </section>

      <FilmStrip className="mt-20 md:mt-28" />

      <section className="px-6 py-24 md:px-10 md:py-36">
        <Reveal>
          <p className="label text-signal">Principles</p>
        </Reveal>
        <div className="mt-10">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.index} delay={i * 0.08}>
              <div className="grid gap-4 border-t border-line py-10 last:border-b md:grid-cols-12 md:items-baseline">
                <span className="label text-fog md:col-span-1">{p.index}</span>
                <h2 className="expanded font-display text-2xl font-bold uppercase leading-tight tracking-tight md:col-span-5 md:text-4xl">
                  {p.name}
                </h2>
                <p className="leading-relaxed text-fog md:col-span-5 md:col-start-8">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-line px-6 py-24 md:px-10 md:py-36">
        <Reveal>
          <p className="label text-signal">Capabilities</p>
        </Reveal>
        <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2">
          {SERVICES.map((s) => (
            <div key={s.index} className="bg-ink p-8 md:p-10">
              <p className="label text-fog">{s.index}</p>
              <h3 className="expanded mt-3 font-display text-xl font-bold uppercase tracking-tight md:text-2xl">
                {s.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-fog">{s.detail}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span key={tag} className="label border border-line px-2 py-1 text-fog">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Stats />
      <Cta />
    </>
  );
}
