import Link from "next/link";
import type { Project } from "@/lib/data";

interface WorkCardProps {
  project: Project;
  priority?: boolean;
  className?: string;
}

export default function WorkCard({ project, className = "" }: WorkCardProps) {
  return (
    <Link href={`/work/${project.slug}`} className={`group block ${className}`}>
      <div className="relative overflow-hidden border border-line bg-coal">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.cover}
          alt={project.title}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="label absolute right-4 top-4 border border-line bg-ink/70 px-2 py-1 text-bone/80 backdrop-blur-sm">
          {project.year}
        </span>
        <span className="label absolute bottom-4 right-4 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-signal text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          ↗
        </span>
      </div>
      <div className="flex items-baseline justify-between gap-4 pt-4">
        <h3 className="expanded font-display text-xl font-bold uppercase leading-none tracking-tight transition-colors group-hover:text-signal md:text-2xl">
          {project.title}
        </h3>
        <p className="label shrink-0 text-fog">
          {project.client} · {project.category}
        </p>
      </div>
    </Link>
  );
}
