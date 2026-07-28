export type Category =
  | "Video Editing"
  | "Graphic Design"
  | "Photography"
  | "Videography"
  | "Motion Design"
  | "Thumbnail Design";

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: Category;
  year: string;
  services: string[];
  blurb: string;
  description: string[];
  deliverables: string[];
  cover: string;
  gallery: [string, string];
  featured?: boolean;
}

const work = (slug: string, n: 1 | 2 | 3) => `/work/${slug}-${n}.svg`;

const img = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=1600&auto=format&fit=crop`;

export const CATEGORIES: Category[] = [
  "Video Editing",
  "Graphic Design",
  "Photography",
  "Videography",
  "Motion Design",
  "Thumbnail Design",
];

export const PROJECTS: Project[] = [
  {
    slug: "neon-district",
    title: "Neon District",
    client: "KAYO",
    category: "Video Editing",
    year: "2026",
    services: ["Video Editing", "Color Grading", "Sound Design"],
    blurb: "A high-voltage music video cut on rhythm, graded for the night.",
    description: [
      "KAYO arrived with nine hours of handheld footage shot across two nights and a release date three weeks out. We built the edit around the track's percussion map: every cut lands on a transient, every drop breathes before it hits.",
      "The grade pushes practical neon sources against deep crushed blacks, and a bespoke grain pass keeps the digital footage feeling like it was shot on reversal stock. The visualizer cut generated more organic shares than the label's paid campaign.",
    ],
    deliverables: ["Main music video (3:42)", "Visualizer loop", "9:16 social cuts ×6", "Stills & cover frame"],
    cover: img("photo-1493225457124-a3eb161ffa5f"),
    gallery: [work("neon-district", 2), work("neon-district", 3)],
    featured: true,
  },
  {
    slug: "aurum-athletics",
    title: "Aurum Athletics",
    client: "AURUM",
    category: "Photography",
    year: "2025",
    services: ["Campaign Photography", "Art Direction", "Retouching"],
    blurb: "Gold-hour campaign photography for a performance wear launch.",
    description: [
      "Aurum's debut collection needed imagery that felt earned, not staged. We shot athletes mid-effort against raw concrete and flat black, letting a single hard light source sculpt the fabric's texture.",
      "The final set of 42 images ran across OOH, e-commerce and a launch film. Retouching stayed restrained: skin keeps its grain, sweat stays where it fell.",
    ],
    deliverables: ["Campaign stills ×42", "E-commerce set", "OOH crops", "Social kit"],
    cover: img("photo-1517836357463-d25dfeac3438"),
    gallery: [work("aurum-athletics", 2), work("aurum-athletics", 3)],
    featured: true,
  },
  {
    slug: "pulse-fest",
    title: "Pulse Fest ’25",
    client: "PULSE LIVE",
    category: "Videography",
    year: "2025",
    services: ["Videography", "Aftermovie Edit", "Drone Operation"],
    blurb: "A three-day festival compressed into ninety seconds of static.",
    description: [
      "Three shooters, two drones, one stage that never stopped. Our field kit was built for speed: cameras stayed rigged, cards were dumped hourly, and a selects reel was being logged before the headliner left the stage.",
      "The aftermovie cut leans into the crowd as the main character. Bass hits are cut with frame-accurate strobes of the light rig; the quiet moments get room to ring out.",
    ],
    deliverables: ["Aftermovie (1:30)", "Stage recaps ×3", "Artist teasers ×8", "RAW select archive"],
    cover: img("photo-1470225620780-dba8ba36b745"),
    gallery: [work("pulse-fest", 2), work("pulse-fest", 3)],
    featured: true,
  },
  {
    slug: "kicks-and-co",
    title: "Kicks & Co.",
    client: "KICKS & CO.",
    category: "Motion Design",
    year: "2026",
    services: ["Motion Design", "3D Animation", "Sound Sync"],
    blurb: "A drop campaign that moves like the product: sharp and spring-loaded.",
    description: [
      "For Kicks & Co.'s seasonal drop we designed a motion system built on one idea: compression and release. Type slams in and settles with a bounce curve tuned to the sneaker's sole geometry.",
      "Every asset was delivered as a templated toolkit, so the in-house team can now render new colorways without touching a keyframe.",
    ],
    deliverables: ["Launch film (0:45)", "Product loops ×5", "Motion toolkit (AE)", "Retail screen pack"],
    cover: img("photo-1542291026-7eec264c27ff"),
    gallery: [work("kicks-and-co", 2), work("kicks-and-co", 3)],
    featured: true,
  },
  {
    slug: "the-grind",
    title: "The Grind",
    client: "GRIND MEDIA",
    category: "Thumbnail Design",
    year: "2026",
    services: ["Thumbnail Design", "Design System", "A/B Testing"],
    blurb: "A thumbnail system that took a podcast from 2% to 7.4% CTR.",
    description: [
      "The Grind publishes three episodes a week, and consistency was killing their click-through. We built a rigid-but-flexible thumbnail system: two type sizes, one expression rule, one accent, infinite combinations.",
      "Six months of A/B data later, average CTR sits at 7.4% and the format is instantly recognizable in a crowded feed.",
    ],
    deliverables: ["Thumbnail system", "Template kit (PSD/Figma)", "140+ episode thumbs", "CTR report"],
    cover: img("photo-1478737270239-2f02b77fc618"),
    gallery: [work("the-grind", 2), work("the-grind", 3)],
    featured: true,
  },
  {
    slug: "harvest-table",
    title: "Harvest Table",
    client: "HARVEST TABLE",
    category: "Graphic Design",
    year: "2025",
    services: ["Brand Identity", "Print Design", "Packaging"],
    blurb: "An identity for a farm-to-table restaurant that refuses rustic clichés.",
    description: [
      "No kraft paper, no hand-drawn leaves. Harvest Table's identity is built on stacked type and the geometry of a place setting: frames within frames, produce treated like product photography.",
      "The system spans menus, wine labels, staff tees and a seasonal poster series letterpressed in two inks.",
    ],
    deliverables: ["Logo & lockups", "Menu system", "Packaging ×6", "Poster series"],
    cover: img("photo-1414235077428-338989a2e8c0"),
    gallery: [work("harvest-table", 2), work("harvest-table", 3)],
    featured: false,
  },
  {
    slug: "velocity",
    title: "Velocity",
    client: "MERIDIAN AUTO",
    category: "Video Editing",
    year: "2024",
    services: ["Commercial Edit", "Motion Design", "Color Grading"],
    blurb: "A 30-second spot cut like a chase scene, with no wasted frames.",
    description: [
      "Meridian's EV launch spot had to feel fast standing still. The edit accelerates structurally: shot lengths halve every five seconds until the logo resolves on a single held frame.",
      "UI overlays were designed as physical dashboard elements rather than floating graphics, keeping the car the interface.",
    ],
    deliverables: ["Hero spot (0:30)", "Cinema cut (0:60)", "Paid social ×10", "Dealer loop"],
    cover: img("photo-1503376780353-7e6692767b70"),
    gallery: [work("velocity", 2), work("velocity", 3)],
    featured: false,
  },
  {
    slug: "solstice",
    title: "Solstice",
    client: "SOLSTICE MAG",
    category: "Photography",
    year: "2026",
    services: ["Editorial Photography", "Set Design", "Retouching"],
    blurb: "A fashion editorial shot through the longest day of the year.",
    description: [
      "Solstice Mag's cover story chased natural light across one day, from dawn haze to noon glare to dusk amber, with set pieces built from flat black and bone muslin to hold the grade together.",
      "The 12-page feature ran with zero color correction beyond a single contrast curve. What you see is what the sun did.",
    ],
    deliverables: ["Cover + 12-page editorial", "BTS film", "Print-ready masters", "Web crops"],
    cover: img("photo-1509631179647-0177331693ae"),
    gallery: [work("solstice", 2), work("solstice", 3)],
    featured: false,
  },
];

export const FEATURED = PROJECTS.filter((p) => p.featured);

export interface Service {
  index: string;
  name: string;
  detail: string;
  tags: string[];
  preview: string;
}

export const SERVICES: Service[] = [
  {
    index: "01",
    name: "Video Editing",
    detail: "Narrative cuts, color grading and sound design that make footage earn its runtime.",
    tags: ["Commercials", "Music Videos", "Documentary"],
    preview: img("photo-1503376780353-7e6692767b70"),
  },
  {
    index: "02",
    name: "Graphic Design",
    detail: "Identities, posters and print systems with nothing decorative and nothing missing.",
    tags: ["Branding", "Print", "Social Kits"],
    preview: img("photo-1414235077428-338989a2e8c0"),
  },
  {
    index: "03",
    name: "Photography",
    detail: "Campaign, editorial and product photography shot with intent, retouched with restraint.",
    tags: ["Campaigns", "Editorial", "Product"],
    preview: img("photo-1517836357463-d25dfeac3438"),
  },
  {
    index: "04",
    name: "Videography",
    detail: "Lean field crews for events, brands and stories that move fast and never wait.",
    tags: ["Events", "Branded", "Aerial"],
    preview: img("photo-1470225620780-dba8ba36b745"),
  },
  {
    index: "05",
    name: "Motion Design & Animation",
    detail: "Type, product and interface animation built on physics you can feel.",
    tags: ["2D/3D", "Title Design", "Toolkits"],
    preview: img("photo-1542291026-7eec264c27ff"),
  },
  {
    index: "06",
    name: "Thumbnail Design",
    detail: "Feed-stopping thumbnail systems engineered around CTR data, not taste alone.",
    tags: ["YouTube", "Podcasts", "A/B Systems"],
    preview: img("photo-1478737270239-2f02b77fc618"),
  },
];

export const PROCESS = [
  {
    index: "01",
    name: "Discover",
    body: "We interrogate the brief until it confesses. References, audience, constraints, the one thing the work must achieve: documented and agreed before a frame is made.",
  },
  {
    index: "02",
    name: "Design",
    body: "Treatments, storyboards and styleframes. You see the direction in high resolution before production starts, so there are no surprises, only decisions.",
  },
  {
    index: "03",
    name: "Produce",
    body: "Shoot days and edit weeks run on shared timelines you can watch in real time. Cuts land on schedule; feedback rounds are structured, not endless.",
  },
  {
    index: "04",
    name: "Deliver",
    body: "Masters in every ratio and codec that matters, organized so your team can find anything in ten seconds. We stay reachable after handoff.",
  },
];

export const STATS = [
  { value: 120, suffix: "+", label: "Projects delivered" },
  { value: 48, suffix: "", label: "Brands & creators" },
  { value: 120, suffix: "M+", label: "Views generated" },
  { value: 7, suffix: "", label: "Years running" },
];

export const QUOTE = {
  text: "ScreenTime took our launch from a folder of raw clips to a campaign that outperformed every benchmark we had. They think like partners, not vendors.",
  name: "Amara O.",
  role: "Head of Brand, Aurum",
};

export const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/studio", label: "Studio" },
  { href: "/contact", label: "Contact" },
];

export const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "YouTube", href: "https://youtube.com" },
  { label: "Behance", href: "https://behance.net" },
  { label: "TikTok", href: "https://tiktok.com" },
  { label: "X", href: "https://x.com" },
];

export const EMAIL = "hello@screentime.media";
