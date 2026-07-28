import { PROJECTS } from "@/lib/data";

/** Endlessly scrolling strip of project frames, like film on a light table. */
export default function FilmStrip({ className = "" }: { className?: string }) {
  const strip = (key: string) => (
    <div key={key} className="flex shrink-0">
      {PROJECTS.map((p) => (
        <div key={`${key}-${p.slug}`} className="group relative shrink-0 border-r border-line" data-hover>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.cover}
            alt={p.title}
            className="h-28 w-auto grayscale transition-all duration-500 group-hover:grayscale-0 md:h-40"
          />
          <span className="label absolute bottom-2 left-2 text-bone/0 transition-colors duration-300 group-hover:text-bone/80">
            {p.title.toUpperCase()}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className={`overflow-hidden border-y border-line ${className}`}>
      <div className="flex w-max animate-marquee-slow-reverse">
        {strip("a")}
        {strip("b")}
      </div>
    </div>
  );
}
