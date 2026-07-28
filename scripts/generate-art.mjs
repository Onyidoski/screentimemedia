// Generates the flat-color SVG artwork system for all portfolio pieces.
// Strictly no gradients — flat fills, linework, halftone dots and film grain only.
// Run: node scripts/generate-art.mjs

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "work");
mkdirSync(OUT, { recursive: true });

const W = 1600;
const H = 1200;
const MONO = "'Courier New', Courier, monospace";
const SANS = "Arial, Helvetica, sans-serif";

// deterministic PRNG so artwork is stable between runs
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const pad = (n, l = 2) => String(n).padStart(l, "0");
const timecode = (rng) =>
  `${pad(Math.floor(rng() * 2))}:${pad(Math.floor(rng() * 60))}:${pad(
    Math.floor(rng() * 60)
  )}:${pad(Math.floor(rng() * 24))}`;

/* ------------------------------ compositions ----------------------------- */

function frames(p, rng, meta) {
  let s = "";
  const sy = 330;
  const sh = 540;
  s += `<rect x="96" y="${sy}" width="1408" height="${sh}" fill="${p.mut}"/>`;
  // sprocket holes
  for (let x = 128; x < 1470; x += 52) {
    s += `<rect x="${x}" y="${sy + 22}" width="20" height="20" fill="${p.bg}"/>`;
    s += `<rect x="${x}" y="${sy + sh - 42}" width="20" height="20" fill="${p.bg}"/>`;
  }
  // frames
  const fw = 248;
  const gap = 40;
  const total = 5 * fw + 4 * gap;
  let x = 96 + (1408 - total) / 2;
  const op = [1, 0.55, 0.28, 0.7, 1];
  for (let i = 0; i < 5; i++) {
    if (i === 2) {
      s += `<rect x="${x}" y="${sy + 62}" width="${fw}" height="${sh - 124}" fill="${p.acc}"/>`;
      s += `<text x="${x + fw / 2}" y="${sy + sh / 2 + 40}" text-anchor="middle" font-family="${SANS}" font-weight="900" font-size="92" fill="${p.bg}" letter-spacing="-2">${esc(meta.short)}</text>`;
    } else {
      s += `<rect x="${x}" y="${sy + 62}" width="${fw}" height="${sh - 124}" fill="${p.fg}" opacity="${op[i]}"/>`;
    }
    x += fw + gap;
  }
  return s;
}

function poster(p, rng, meta) {
  let s = "";
  s += `<text x="130" y="880" font-family="${SANS}" font-weight="900" font-size="760" fill="none" stroke="${p.fg}" stroke-width="4" letter-spacing="-30">${pad(
    meta.index
  )}</text>`;
  s += `<rect x="150" y="960" width="420" height="28" fill="${p.acc}"/>`;
  s += `<text x="150" y="1060" font-family="${SANS}" font-weight="800" font-size="72" fill="${p.fg}" letter-spacing="4">${esc(
    meta.title.toUpperCase()
  )}</text>`;
  s += `<circle cx="1290" cy="330" r="150" fill="${p.acc}"/>`;
  s += `<circle cx="1290" cy="330" r="210" fill="none" stroke="${p.fg}" stroke-width="3"/>`;
  return s;
}

function halftone(p, rng, meta) {
  let s = "";
  for (let row = 0; row < 12; row++) {
    for (let col = 0; col < 16; col++) {
      const cx = 150 + col * 88;
      const cy = 150 + row * 88;
      const wave = Math.sin((col / 16) * Math.PI) * 20;
      const r = 4 + wave + rng() * 8;
      s += `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="${p.fg}" opacity="0.85"/>`;
    }
  }
  s += `<circle cx="1120" cy="640" r="330" fill="${p.acc}"/>`;
  s += `<circle cx="1120" cy="640" r="400" fill="none" stroke="${p.fg}" stroke-width="3"/>`;
  s += `<circle cx="1120" cy="640" r="60" fill="${p.bg}"/>`;
  return s;
}

function viewfinder(p, rng, meta) {
  let s = "";
  const cx = 800;
  const cy = 580;
  s += `<line x1="96" y1="${cy}" x2="1504" y2="${cy}" stroke="${p.fg}" stroke-width="2" opacity="0.35" stroke-dasharray="14 18"/>`;
  s += `<line x1="${cx}" y1="120" x2="${cx}" y2="1080" stroke="${p.fg}" stroke-width="2" opacity="0.35" stroke-dasharray="14 18"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="320" fill="none" stroke="${p.fg}" stroke-width="4"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="320" fill="${p.mut}" opacity="0.55"/>`;
  for (let a = 0; a < 360; a += 30) {
    const rad = (a * Math.PI) / 180;
    const x1 = cx + Math.cos(rad) * 350;
    const y1 = cy + Math.sin(rad) * 350;
    const x2 = cx + Math.cos(rad) * 388;
    const y2 = cy + Math.sin(rad) * 388;
    s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${p.fg}" stroke-width="4"/>`;
  }
  s += `<text x="${cx}" y="${cy + 34}" text-anchor="middle" font-family="${SANS}" font-weight="900" font-size="110" fill="${p.fg}" letter-spacing="6">${esc(
    meta.short
  )}</text>`;
  s += `<circle cx="1300" cy="220" r="22" fill="${p.acc}"/>`;
  s += `<text x="1342" y="234" font-family="${MONO}" font-size="40" fill="${p.acc}" letter-spacing="4">REC</text>`;
  s += `<text x="${cx}" y="1020" text-anchor="middle" font-family="${MONO}" font-size="44" fill="${p.fg}" letter-spacing="6">${timecode(
    rng
  )}</text>`;
  return s;
}

function slats(p, rng, meta) {
  let s = "";
  let x = 96;
  let i = 0;
  while (x < 1504) {
    const w = 40 + Math.floor(rng() * 5) * 26;
    let fill;
    if (i % 6 === 3) fill = p.acc;
    else if (i % 4 === 1) fill = p.fg;
    else fill = p.mut;
    const h = 640 + Math.floor(rng() * 4) * 60;
    s += `<rect x="${x}" y="${880 - h}" width="${Math.min(w, 1504 - x)}" height="${h}" fill="${fill}"/>`;
    x += w + 14;
    i++;
  }
  s += `<rect x="96" y="920" width="1408" height="4" fill="${p.fg}"/>`;
  const px = 300 + Math.floor(rng() * 5) * 180;
  s += `<polygon points="${px},920 ${px - 22},962 ${px + 22},962" fill="${p.acc}"/>`;
  s += `<text x="1504" y="1060" text-anchor="end" font-family="${MONO}" font-size="44" fill="${p.fg}" letter-spacing="6">${timecode(
    rng
  )}</text>`;
  return s;
}

function diagonal(p, rng, meta) {
  let s = "";
  const bands = [
    { h: 200, fill: p.mut, o: 1 },
    { h: 130, fill: p.fg, o: 0.9 },
    { h: 90, fill: p.acc, o: 1 },
    { h: 170, fill: p.fg, o: 0.3 },
    { h: 110, fill: p.mut, o: 1 },
    { h: 60, fill: p.fg, o: 0.65 },
  ];
  let y = -300;
  let inner = "";
  for (const b of bands) {
    inner += `<rect x="-400" y="${y}" width="2400" height="${b.h}" fill="${b.fill}" opacity="${b.o}"/>`;
    y += b.h + 46;
  }
  s += `<g transform="rotate(-18 800 600)">${inner}</g>`;
  s += `<circle cx="1240" cy="820" r="120" fill="${p.acc}"/>`;
  s += `<text x="1240" y="852" text-anchor="middle" font-family="${SANS}" font-weight="900" font-size="88" fill="${p.bg}">${pad(
    meta.index
  )}</text>`;
  return s;
}

function waveform(p, rng, meta) {
  let s = "";
  const base = 620;
  s += `<line x1="96" y1="${base}" x2="1504" y2="${base}" stroke="${p.fg}" stroke-width="3"/>`;
  let x = 140;
  const hotStart = 0.42 + rng() * 0.1;
  const hotEnd = hotStart + 0.18;
  const steps = 46;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const env = Math.sin(t * Math.PI);
    const h = 30 + env * (60 + rng() * 380);
    const hot = t > hotStart && t < hotEnd;
    s += `<rect x="${x}" y="${(base - h).toFixed(1)}" width="14" height="${(h * 2).toFixed(1)}" fill="${
      hot ? p.acc : p.fg
    }"/>`;
    x += 29;
  }
  s += `<text x="96" y="280" font-family="${SANS}" font-weight="900" font-size="120" fill="${p.mut}" letter-spacing="10">${esc(
    meta.title.toUpperCase()
  )}</text>`;
  s += `<text x="1504" y="1020" text-anchor="end" font-family="${MONO}" font-size="44" fill="${p.fg}" letter-spacing="6">${timecode(
    rng
  )}</text>`;
  return s;
}

function stack(p, rng, meta) {
  let s = "";
  s += `<rect x="220" y="160" width="1160" height="880" fill="none" stroke="${p.fg}" stroke-width="3"/>`;
  s += `<rect x="320" y="260" width="960" height="680" fill="${p.mut}"/>`;
  s += `<rect x="420" y="360" width="760" height="480" fill="${p.fg}"/>`;
  s += `<text x="800" y="700" text-anchor="middle" font-family="${SANS}" font-weight="900" font-size="330" fill="${p.bg}" letter-spacing="-8">${esc(
    meta.short
  )}</text>`;
  s += `<rect x="1152" y="212" width="96" height="96" fill="${p.acc}"/>`;
  s += `<text x="800" y="930" text-anchor="middle" font-family="${MONO}" font-size="38" fill="${p.fg}" opacity="0.75" letter-spacing="8">${esc(
    meta.title.toUpperCase()
  )}</text>`;
  return s;
}

const TEMPLATES = { frames, poster, halftone, viewfinder, slats, diagonal, waveform, stack };

/* --------------------------------- projects ------------------------------ */

const PROJECTS = [
  { slug: "neon-district", title: "Neon District", short: "ND", index: 1, category: "VIDEO EDITING", year: "2026", tpl: "frames", palette: { bg: "#0E0E12", fg: "#F0EDE3", acc: "#FF4A1F", mut: "#2A2A33" } },
  { slug: "aurum-athletics", title: "Aurum Athletics", short: "AA", index: 2, category: "PHOTOGRAPHY", year: "2025", tpl: "halftone", palette: { bg: "#17130B", fg: "#F0EDE3", acc: "#D9A441", mut: "#3A2E18" } },
  { slug: "pulse-fest", title: "Pulse Fest ’25", short: "PF", index: 3, category: "VIDEOGRAPHY", year: "2025", tpl: "waveform", palette: { bg: "#0F0D0B", fg: "#E9E4D4", acc: "#FF4A1F", mut: "#2B2620" } },
  { slug: "kicks-and-co", title: "Kicks & Co.", short: "KC", index: 4, category: "MOTION DESIGN", year: "2026", tpl: "slats", palette: { bg: "#0D100C", fg: "#F0EDE3", acc: "#9DB47C", mut: "#232A1F" } },
  { slug: "the-grind", title: "The Grind", short: "TG", index: 5, category: "THUMBNAIL DESIGN", year: "2026", tpl: "poster", palette: { bg: "#12100E", fg: "#EDE8DA", acc: "#FF4A1F", mut: "#2E2A24" } },
  { slug: "harvest-table", title: "Harvest Table", short: "HT", index: 6, category: "GRAPHIC DESIGN", year: "2025", tpl: "stack", palette: { bg: "#141109", fg: "#F0EADC", acc: "#C96B32", mut: "#33270F" } },
  { slug: "velocity", title: "Velocity", short: "VL", index: 7, category: "VIDEO EDITING", year: "2024", tpl: "diagonal", palette: { bg: "#0C0E12", fg: "#EDEBE2", acc: "#5B7C99", mut: "#1E2630" } },
  { slug: "solstice", title: "Solstice", short: "SO", index: 8, category: "PHOTOGRAPHY", year: "2026", tpl: "viewfinder", palette: { bg: "#15130F", fg: "#F0EDE3", acc: "#C8BFA5", mut: "#33302A" } },
];

/* --------------------------------- render -------------------------------- */

function brackets(p) {
  const m = 96;
  const l = 46;
  const c = [
    [m, m, 1, 1],
    [W - m, m, -1, 1],
    [m, H - m, 1, -1],
    [W - m, H - m, -1, -1],
  ];
  return c
    .map(
      ([x, y, sx, sy]) =>
        `<path d="M ${x + sx * l} ${y} L ${x} ${y} L ${x} ${y + sy * l}" stroke="${p.fg}" stroke-width="3" fill="none" opacity="0.8"/>`
    )
    .join("");
}

function chrome(p, meta) {
  return `
  <text x="150" y="150" font-family="${MONO}" font-size="26" fill="${p.fg}" opacity="0.65" letter-spacing="6">SCREEN/${pad(
    meta.index
  )} — ${esc(meta.title.toUpperCase())}</text>
  <text x="1450" y="150" text-anchor="end" font-family="${MONO}" font-size="26" fill="${p.fg}" opacity="0.65" letter-spacing="6">${esc(
    meta.category
  )} — ${meta.year}</text>
  <text x="150" y="1052" font-family="${MONO}" font-size="24" fill="${p.fg}" opacity="0.45" letter-spacing="6">SCREENTIME MEDIA®</text>
  ${brackets(p)}`;
}

function svg(p, inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="${p.bg}"/>
  ${inner}
  <rect width="${W}" height="${H}" filter="url(#grain)" opacity="0.08"/>
</svg>`;
}

for (const proj of PROJECTS) {
  const tpl = TEMPLATES[proj.tpl];
  const p = proj.palette;

  // 1 — full composition
  writeFileSync(
    join(OUT, `${proj.slug}-1.svg`),
    svg(p, tpl(p, mulberry32(proj.index * 101), proj) + chrome(p, proj))
  );

  // 2 — zoomed crop, new seed
  const z = 1.85;
  writeFileSync(
    join(OUT, `${proj.slug}-2.svg`),
    svg(
      p,
      `<g transform="translate(${(-(z - 1) * W) / 2 - 120}, ${(-(z - 1) * H) / 2 + 60}) scale(${z})">${tpl(
        p,
        mulberry32(proj.index * 101 + 7),
        proj
      )}</g>`
    )
  );

  // 3 — inverted surface variant
  const inv = { bg: p.mut, fg: p.fg, acc: p.acc, mut: p.bg };
  writeFileSync(
    join(OUT, `${proj.slug}-3.svg`),
    svg(inv, tpl(inv, mulberry32(proj.index * 101 + 13), proj) + chrome(inv, proj))
  );
}

console.log(`Generated ${PROJECTS.length * 3} artworks in ${OUT}`);
