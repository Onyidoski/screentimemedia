import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/data";
import { Reveal, SplitWords } from "@/components/reveal";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.blurb,
  };
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const meta: [string, string][] = [
    ["Client", project.client],
    ["Year", project.year],
    ["Category", project.category],
    ["Services", project.services.join(" / ")],
  ];

  return (
    <article className="pt-32 md:pt-44">
      <header className="px-6 md:px-10">
        <Reveal>
          <p className="label text-signal">
            {project.category} · {project.year}
          </p>
        </Reveal>
        <h1 className="expanded mt-4 font-display text-[10vw] font-black uppercase leading-[0.85] tracking-tight md:text-[9vw]">
          <SplitWords text={project.title} />
        </h1>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fog md:text-xl">
            {project.blurb}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
          {meta.map(([label, value]) => (
            <div key={label} className="bg-ink px-5 py-5">
              <p className="label text-fog">{label}</p>
              <p className="label mt-2 leading-relaxed text-bone">{value}</p>
            </div>
          ))}
        </div>
      </header>

      <Reveal className="mt-14 px-6 md:mt-20 md:px-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project.cover} alt={project.title} className="w-full border border-line" />
      </Reveal>

      <div className="grid gap-10 px-6 py-20 md:grid-cols-12 md:px-10 md:py-32">
        <Reveal className="md:col-span-3">
          <p className="label text-signal">The brief</p>
        </Reveal>
        <div className="space-y-6 md:col-span-7 md:col-start-5">
          {project.description.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="text-lg leading-relaxed text-bone/85">{paragraph}</p>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <div className="pt-6">
              <p className="label text-fog">Deliverables</p>
              <ul className="mt-4 space-y-2">
                {project.deliverables.map((item) => (
                  <li key={item} className="label flex items-center gap-3 text-bone">
                    <span className="text-signal">+</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="grid gap-10 px-6 md:grid-cols-2 md:px-10">
        {project.gallery.map((src, i) => (
          <Reveal key={src} delay={i * 0.12} className={i === 1 ? "md:mt-20" : ""}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`${project.title} detail ${i + 1}`}
              loading="lazy"
              className="w-full border border-line"
            />
          </Reveal>
        ))}
      </div>

      <Link href={`/work/${next.slug}`} className="group mt-24 block border-t border-line px-6 py-16 md:mt-32 md:px-10 md:py-24">
        <p className="label text-fog">Next project</p>
        <div className="mt-4 flex items-baseline justify-between gap-6">
          <span className="expanded font-display text-[10vw] font-black uppercase leading-[0.9] tracking-tight transition-colors group-hover:text-signal md:text-[6vw]">
            {next.title}
          </span>
          <span className="label shrink-0 text-fog transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-signal">
            ↗
          </span>
        </div>
      </Link>
    </article>
  );
}
