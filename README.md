# SCREENTIME MEDIA — Portfolio

High-end portfolio site for ScreenTime Media, a creative studio covering video
editing, graphic design, photography, videography, motion design & animation,
and thumbnail design.

Built with **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 +
framer-motion + lenis**.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build
npm start          # serve the production build
```

## Structure

```
src/
  app/
    page.tsx            # home
    work/page.tsx       # filterable work index
    work/[slug]/        # case study pages (statically generated)
    studio/page.tsx     # about the studio
    contact/page.tsx    # brief form
  components/           # chrome (nav, cursor, preloader…) + home sections
  lib/data.ts           # ALL content: projects, services, stats, process
public/work/            # generated flat-color SVG artwork (no gradients)
scripts/generate-art.mjs# regenerates the artwork system (npm run generate:art)
```

## CMS-ready by design

All site content lives in `src/lib/data.ts` behind simple typed collections
(`PROJECTS`, `SERVICES`, `STATS`, `PROCESS`). Case-study pages are statically
generated from that data via `generateStaticParams`, so swapping the file for a
CMS fetch (Sanity/Strapi/Next admin panel) later is a one-file change — the
components stay untouched.

## Design system

- Flat colors only — **no gradients anywhere**: `ink` background, `bone` text,
  `signal` orange accent, hairline `line` borders, film-grain overlay.
- Typography: Archivo (expanded display) + IBM Plex Mono (labels, timecodes).
- Motion: custom cursor, magnetic buttons, staggered word reveals, smooth
  scrolling, marquee strips, live 24fps timecode, accordion process list.
