"use client";

import Magnetic from "@/components/magnetic";

export default function ShowreelBadge({ className = "" }: { className?: string }) {
  return (
    <Magnetic className={className}>
      <button
        type="button"
        aria-label="Play showreel"
        className="group relative block h-32 w-32 md:h-40 md:w-40"
      >
        <svg viewBox="0 0 120 120" className="h-full w-full animate-rotate-slow">
          <defs>
            <path id="badge-circle" d="M 60,60 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0" />
          </defs>
          <text
            className="fill-bone"
            style={{ fontSize: "10px", letterSpacing: "0.16em", fontFamily: "'Courier New', monospace" }}
          >
            <textPath href="#badge-circle">PLAY SHOWREEL · SCREENTIME MEDIA · 2026 ·</textPath>
          </text>
        </svg>
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-signal transition-transform duration-500 ease-out group-hover:scale-125 md:h-14 md:w-14">
            <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-ink">
              <path d="M6 4l14 8-14 8z" />
            </svg>
          </span>
        </span>
      </button>
    </Magnetic>
  );
}
