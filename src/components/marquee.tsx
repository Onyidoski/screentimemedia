interface MarqueeProps {
  items: string[];
  className?: string;
  slow?: boolean;
  separator?: string;
}

export default function Marquee({ items, className = "", slow = false, separator = "✦" }: MarqueeProps) {
  const row = (key: string) => (
    <div key={key} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="expanded whitespace-nowrap px-8 font-display text-2xl font-bold uppercase tracking-tight md:text-4xl">
            {item}
          </span>
          <span className="text-signal">{separator}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`overflow-hidden border-y border-line py-4 md:py-5 ${className}`}>
      <div className={`flex w-max ${slow ? "animate-marquee-slow" : "animate-marquee"}`}>
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
