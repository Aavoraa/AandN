/**
 * ─────────────────────────────────────────────────────────────
 *  A&N ESTABLISHMENTS — SITE CONTENT
 *  Single source of truth for copy, contact details, services,
 *  projects and imagery. Edit here; components read from here.
 *
 *  Contact details below match the official visiting cards and
 *  letterhead. Do not add statistics, awards, years of experience
 *  or testimonials unless they are verified by the company.
 * ─────────────────────────────────────────────────────────────
 */

/** Builds an optimised Unsplash source URL. Replace with your own photography (e.g. "/projects/xyz.jpg") at any time. */
/** Full-resolution source (3840px, q90); Next.js then serves each screen the size it needs. */
const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=3840&q=90`;

export type Img = { src: string; alt: string };

// ── Company ──────────────────────────────────────────────────
export const company = {
  name: "A&N Establishments",
  legalName: "A & N Establishments",
  brand: "Aesthetic Nirvana",
  intro:
    "A construction partner for apartments, individual houses, villas and commercial buildings — taking projects from initial planning and design coordination through construction, finishing and final handover.",
  directors: [
    { name: "Arun Pandian", role: "Director", phone: "+91 91765 41000" },
    { name: "Nirin", role: "Director", phone: "+91 84387 25255" },
  ],
  phones: ["+91 91765 41000", "+91 84387 25255"],
  email: "aandnestablishments@gmail.com",
  address: {
    lines: ["49/2, Ground Floor, Marudhu Pandiyar Salai,", "Kamarajapuram, Velachery,", "Chennai – 600 042."],
    street: "49/2, Ground Floor, Marudhu Pandiyar Salai, Kamarajapuram, Velachery",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600042",
    country: "IN",
  },
  /** WhatsApp number in international format without "+" or spaces. */
  whatsapp: "919176541000",
  whatsappMessage: "Hello A&N Establishments, I would like to discuss a construction project.",
  mapsQuery: "49/2 Marudhu Pandiyar Salai, Kamarajapuram, Velachery, Chennai 600042",
};

export const tel = (p: string) => `tel:${p.replace(/\s/g, "")}`;
export const whatsappHref = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(company.whatsappMessage)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(company.mapsQuery)}&output=embed`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapsQuery)}`;

// ── Navigation ───────────────────────────────────────────────
export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Our Process", href: "#process" },
  { label: "Contact", href: "#contact" },
] as const;

// ── Imagery library ──────────────────────────────────────────
// Sourced from Unsplash (free licence) for layout demonstration.
// Swap for the company's own project photography when available.
export const images = {
  heroApartmentDusk: { src: u("1758448617677-2f8bebc56d9e"), alt: "Contemporary apartment building at dusk with landscaped entrance and warm interior lighting" },
  heroTerraces: { src: u("1742570172640-364780df34c3"), alt: "Curved apartment terraces glowing with warm light at night" },
  heroBalconies: { src: u("1624204386084-dd8c05e32226"), alt: "Apartment balconies against a soft sunset sky" },

  aptLobby: { src: u("1784900864232-7de1c1525db0"), alt: "New residential tower with glass balconies and a warmly lit double-height lobby among landscaped gardens at dusk" },
  aptGardens: { src: u("1785632662515-4e5eee8b080f"), alt: "Modern residential apartment tower with balconies, landscaped gardens, palm trees and a pool terrace" },
  aptBalconies: { src: u("1784894690165-8c6fe7dae24d"), alt: "Modern apartment building with deep balconies, trees and a landscaped entrance" },
  aptTerraced: { src: u("1599729120260-b694e0e16207"), alt: "White terraced apartment building with planted balconies" },
  aptYellow: { src: u("1692681272972-ad7ae5a8a7fd"), alt: "White apartment tower with yellow balcony rails behind trees" },
  aptCourt: { src: u("1621070659899-40b6b6f6731d"), alt: "White apartment building with balconies beside a flowering tree" },
  aptCurves: { src: u("1791188212443-46c4cc02debd"), alt: "Completed residential building in warm stone with curved balconies and mature trees" },
  aptForest: { src: u("1638290885571-086b7b8281a7"), alt: "Apartment tower with balconies planted with trees and greenery" },
  aptBrick: { src: u("1789023203459-f3c6b840c453"), alt: "Terracotta apartment building with white balconies and plants" },
  aptTropical: { src: u("1694694314752-14a25e3cfdec"), alt: "Residential towers around a swimming pool with palm trees under a blue sky" },
  aptNightLights: { src: u("1787162685715-047c620d9afa"), alt: "Modern high-rise apartments with glowing windows at night" },
  aptLeafy: { src: u("1778062374975-2aee9873d439"), alt: "Brick and white apartment building framed by leafy trees" },
  aptGolden: { src: u("1717924601473-49aee3a39f19"), alt: "Apartment balconies with plants in warm golden evening light" },
  aptSandstone: { src: u("1664813954641-1ffcb7b55fd1"), alt: "Sandstone apartment building with a curved corner and balconies" },
  aptMinimal: { src: u("1512845296467-183ccf124347"), alt: "Minimal white apartment facade with recessed balconies" },
  // sharpened locally from the 2560 px Unsplash original (photo-1782297247938-bfc51277b82f), upscaled to 3840 px
  aptAvenue: { src: "/fly/avenue.webp", alt: "New residential apartment block with a tree-lined paved drive" },
  aptStacked: { src: u("1551361415-69c87624334f"), alt: "New white apartment building with stacked glass balconies" },
  aptBronze: { src: u("1792699941747-6b931c3afc85"), alt: "New bronze-clad apartment tower with a landscaped entrance" },
  aptBeigeTower: { src: u("1647025980693-04e6b24a6d78"), alt: "New beige apartment tower with deep balconies against a blue sky" },
  aptRising: { src: u("1775733924031-521cd86c69cc"), alt: "Multi-storey apartment building with planted balconies" },
  aptNight: { src: u("1781978775940-cc2c9f2198ba"), alt: "Glazed apartment balconies lit from within at night" },
  aptWhite: { src: u("1592276040264-e10344a6a10e"), alt: "White apartment building with deep balconies" },
  aptGeometry: { src: u("1605267143746-999bf61d0d08"), alt: "Geometric apartment facade with timber insets" },

  houseDusk: { src: u("1748063578185-3d68121b11ff"), alt: "Contemporary independent house glowing at dusk" },
  houseTimber: { src: u("1756706718604-ef4af3970e33"), alt: "Modern concrete and timber house among trees" },
  houseGarden: { src: u("1757524492552-d47a66a2b63e"), alt: "Modern house with large glazing at sunset" },
  houseWhite: { src: u("1580587771525-78b9dba3b914"), alt: "White contemporary house with a pool" },

  villaPool: { src: u("1613490493576-7fde63acd811"), alt: "Modern villa with timber soffit overlooking a pool" },
  villaLawn: { src: u("1706808849780-7a04fbac83ef"), alt: "Modern villa with pool and loungers on a landscaped lawn" },
  villaWhite: { src: u("1613977257363-707ba9348227"), alt: "White villa with swimming pool and outdoor lounge" },
  villaGlass: { src: u("1582268611958-ebfd161ef9cf"), alt: "Glass-walled villa pavilion beside a pool" },

  commNight: { src: u("1756222520867-24885e515832"), alt: "Commercial building with illuminated window reveals at dusk" },
  commGlass: { src: u("1776941251062-5cceb9ec9e2c"), alt: "Commercial building with curved glass facade" },
  commFrame: { src: u("1543892607-04657ef3a279"), alt: "Contemporary commercial building facade" },
  commCurtain: { src: u("1621831337128-35676ca30868"), alt: "Curved glass curtain wall of an office building" },

  // AI-generated architecture renders from Freepik (free licence, credited in the footer)
  buildFrame: { src: "/freepik/concrete-steps.webp", alt: "Concrete building with broad stone steps at dusk" },
  buildSlabs: { src: "/freepik/concrete-courtyard.webp", alt: "Concrete courtyard with colonnades and a reflecting pool" },
  buildScaffold: { src: "/freepik/concrete-dusk.webp", alt: "Symmetrical concrete towers framing a sunset sky" },

  detailSteps: { src: "/freepik/concrete-stairs.webp", alt: "Broad concrete stair rising to a layered building" },
  detailLight: { src: "/freepik/concrete-light.webp", alt: "Sunlight falling between two concrete towers onto a wide stair" },
  detailCurve: { src: "/freepik/concrete-reflection.webp", alt: "Stepped concrete building reflected in a long pool" },
  detailCorridor: { src: u("1620902740358-c07fe4916812"), alt: "Concrete stair and corridor in monochrome" },
  detailShadow: { src: "/freepik/concrete-shadow.webp", alt: "Angular concrete forms with the sun breaking through" },
  detailMarble: { src: u("1551554781-c46200ea959d"), alt: "Polished white marble with grey veining" },
  detailStone: { src: u("1603369425250-b276f2006ec0"), alt: "Textured light grey stone surface" },

  interiorLiving: { src: u("1724582586529-62622e50c0b3"), alt: "Calm modern living room with floor-to-ceiling glazing" },
  interiorLounge: { src: u("1757924461488-ef9ad0670978"), alt: "Modern living room with large windows" },
  interiorKitchen: { src: u("1778272617829-7074f9f4ca4f"), alt: "Modern kitchen island with bar stools" },
} satisfies Record<string, Img>;

// ── Hero ─────────────────────────────────────────────────────
export const hero = {
  /** Two-line headline: the first line in ivory, the second in silver italic (see .hero-accent). */
  headline: ["Crafted with care,", "built to endure."],
  /** The sub-quote under the headline. */
  quote: "From the first drawing to the final handover, we plan, build and deliver spaces made for life.",
  primaryCta: { label: "Discuss your project", href: "#contact" },
  secondaryCta: { label: "Explore our work", href: "#projects" },
  /**
   * Cut-out building (transparent WebP/PNG). The hero shows the whole image,
   * scaled to fit below the headline and between the side columns. Use a new file name when
   * you replace it: Next.js caches optimised images by URL.
   */
  building: { src: "/hero/campus.webp", alt: "Contemporary residential and commercial towers with glazed facades and landscaped terraces" },
};

// ── Services (ORDER IS FIXED — do not reorder) ───────────────
export type ServiceKey = "apartments" | "individual-houses" | "villas" | "commercial-buildings";

export const services: {
  key: ServiceKey;
  no: string;
  title: string;
  short: string;
  description: string;
  cta: string;
  scope: string[];
  images: Img[];
}[] = [
  {
    key: "apartments",
    no: "01",
    title: "Apartments",
    short: "Apartments",
    description: "Thoughtfully developed apartment buildings designed to balance functionality, comfort and contemporary living.",
    cta: "Explore apartments",
    scope: ["Multi-storey residential", "Facades & balconies", "Common areas & landscaping", "Finishing & handover"],
    images: [images.aptLobby, images.aptRising, images.aptNight, images.interiorLounge],
  },
  {
    key: "individual-houses",
    no: "02",
    title: "Individual Houses",
    short: "Houses",
    description: "Personalised homes designed around individual aspirations, functional requirements and lasting quality.",
    cta: "Explore individual houses",
    scope: ["Independent homes", "Exterior facades", "Interiors coordination"],
    images: [images.houseDusk, images.houseTimber, images.interiorLiving],
  },
  {
    key: "villas",
    no: "03",
    title: "Villas",
    short: "Villas",
    description: "Distinctive villa developments that combine architectural character, privacy and elevated living experiences.",
    cta: "Explore villas",
    scope: ["Villa developments", "Landscaped gardens", "Pools & outdoor living"],
    images: [images.villaPool, images.villaLawn],
  },
  {
    key: "commercial-buildings",
    no: "04",
    title: "Commercial Buildings",
    short: "Commercial",
    description: "Purpose-driven commercial spaces designed to support businesses through intelligent planning and quality construction.",
    cta: "Explore commercial buildings",
    scope: ["Office buildings", "Commercial complexes", "Retail buildings"],
    images: [images.commNight, images.commGlass],
  },
];

export const serviceTitle = (k: ServiceKey) => services.find((s) => s.key === k)!.title;

// ── Projects (SAMPLE CONTENT) ────────────────────────────────
// Placeholder projects for layout demonstration only. Replace each
// entry with a real A&N Establishments project when supplied.
export type Project = {
  slug: string;
  sample: boolean;
  name: string;
  category: ServiceKey;
  location: string;
  status: "Completed" | "Ongoing" | "Upcoming";
  summary: string;
  overview: string;
  specs: { label: string; value: string }[];
  scope: string[];
  cover: Img;
  gallery: Img[];
};

const TBC = "To be updated";

export const projects: Project[] = [
  {
    slug: "sample-apartment-residences",
    sample: true,
    name: "Sample Apartment Residences",
    category: "apartments",
    location: "Chennai — location to be updated",
    status: "Completed",
    summary: "A placeholder multi-storey residential building used to demonstrate the project layout.",
    overview:
      "This is sample content. Replace it with a real apartment project: its architectural intent, the scale of the building, the challenges solved during construction and how the finished spaces serve their residents.",
    specs: [
      { label: "Typology", value: "Multi-storey apartments" },
      { label: "Built-up area", value: TBC },
      { label: "Floors", value: TBC },
      { label: "Units", value: TBC },
    ],
    scope: ["Planning & design coordination", "Structure & construction", "Facade & finishing", "Final handover"],
    cover: images.heroApartmentDusk,
    gallery: [images.heroApartmentDusk, images.aptNight, images.interiorLounge, images.buildSlabs],
  },
  {
    slug: "sample-garden-apartments",
    sample: true,
    name: "Sample Garden Apartments",
    category: "apartments",
    location: "Chennai — location to be updated",
    status: "Ongoing",
    summary: "A placeholder apartment development with planted balconies and shared amenities.",
    overview:
      "This is sample content. Replace it with an ongoing apartment project — current construction stage, planned completion and the scope A&N Establishments is delivering.",
    specs: [
      { label: "Typology", value: "Apartments" },
      { label: "Built-up area", value: TBC },
      { label: "Floors", value: TBC },
      { label: "Stage", value: TBC },
    ],
    scope: ["Estimation & preparation", "Construction & execution", "Quality review"],
    cover: images.aptRising,
    gallery: [images.aptRising, images.aptWhite, images.buildFrame],
  },
  {
    slug: "sample-courtyard-house",
    sample: true,
    name: "Sample Courtyard House",
    category: "individual-houses",
    location: "Chennai — location to be updated",
    status: "Completed",
    summary: "A placeholder independent residence shaped around light, privacy and family life.",
    overview:
      "This is sample content. Replace it with a real individual house — the client's brief, how the home was planned around their requirements and the craftsmanship in its finishes.",
    specs: [
      { label: "Typology", value: "Independent house" },
      { label: "Plot area", value: TBC },
      { label: "Built-up area", value: TBC },
      { label: "Floors", value: TBC },
    ],
    scope: ["Initial consultation", "Construction & execution", "Finishing & handover"],
    cover: images.houseDusk,
    gallery: [images.houseDusk, images.houseGarden, images.interiorLiving],
  },
  {
    slug: "sample-timber-residence",
    sample: true,
    name: "Sample Timber Residence",
    category: "individual-houses",
    location: "Location to be updated",
    status: "Upcoming",
    summary: "A placeholder concrete-and-timber home demonstrating the upcoming-project format.",
    overview: "This is sample content. Replace it with an upcoming individual house project and its planned scope.",
    specs: [
      { label: "Typology", value: "Independent house" },
      { label: "Built-up area", value: TBC },
      { label: "Stage", value: TBC },
    ],
    scope: ["Planning & design coordination", "Estimation & preparation"],
    cover: images.houseTimber,
    gallery: [images.houseTimber, images.houseWhite],
  },
  {
    slug: "sample-poolside-villa",
    sample: true,
    name: "Sample Poolside Villa",
    category: "villas",
    location: "Location to be updated",
    status: "Completed",
    summary: "A placeholder villa with generous overhangs, a reflecting pool and landscaped grounds.",
    overview:
      "This is sample content. Replace it with a real villa project — the character of the architecture, outdoor living spaces and the level of finish delivered.",
    specs: [
      { label: "Typology", value: "Villa" },
      { label: "Plot area", value: TBC },
      { label: "Built-up area", value: TBC },
      { label: "Features", value: TBC },
    ],
    scope: ["Construction & execution", "Landscape & pool coordination", "Finishing & handover"],
    cover: images.villaPool,
    gallery: [images.villaPool, images.villaGlass, images.villaWhite],
  },
  {
    slug: "sample-villa-enclave",
    sample: true,
    name: "Sample Villa Enclave",
    category: "villas",
    location: "Location to be updated",
    status: "Ongoing",
    summary: "A placeholder gated villa community demonstrating a multi-unit villa project.",
    overview: "This is sample content. Replace it with a villa development and its current progress.",
    specs: [
      { label: "Typology", value: "Villa development" },
      { label: "Villas", value: TBC },
      { label: "Stage", value: TBC },
    ],
    scope: ["Planning & design coordination", "Construction & execution"],
    cover: images.villaLawn,
    gallery: [images.villaLawn, images.villaWhite],
  },
  {
    slug: "sample-commercial-block",
    sample: true,
    name: "Sample Commercial Block",
    category: "commercial-buildings",
    location: "Chennai — location to be updated",
    status: "Completed",
    summary: "A placeholder office building with a rhythmic, illuminated facade.",
    overview:
      "This is sample content. Replace it with a real commercial project — the business it serves, the planning of its floor plates and the construction delivered.",
    specs: [
      { label: "Typology", value: "Commercial / office" },
      { label: "Built-up area", value: TBC },
      { label: "Floors", value: TBC },
    ],
    scope: ["Estimation & preparation", "Construction & execution", "Final handover"],
    cover: images.commNight,
    gallery: [images.commNight, images.commFrame, images.commCurtain],
  },
  {
    slug: "sample-retail-pavilion",
    sample: true,
    name: "Sample Retail Pavilion",
    category: "commercial-buildings",
    location: "Location to be updated",
    status: "Upcoming",
    summary: "A placeholder retail building with a sculpted glass frontage.",
    overview: "This is sample content. Replace it with an upcoming commercial or retail project.",
    specs: [
      { label: "Typology", value: "Retail" },
      { label: "Built-up area", value: TBC },
    ],
    scope: ["Initial consultation", "Planning & design coordination"],
    cover: images.commGlass,
    gallery: [images.commGlass, images.commCurtain],
  },
];

// ── Process ──────────────────────────────────────────────────
export const process = [
  { no: "01", title: "Initial Consultation", text: "Understanding client requirements, expectations, budget and project objectives." },
  { no: "02", title: "Planning & Design Coordination", text: "Developing the project vision, coordinating planning requirements and establishing execution priorities." },
  { no: "03", title: "Estimation & Preparation", text: "Understanding project scope, preparing estimates and planning resources." },
  { no: "04", title: "Construction & Execution", text: "Executing construction activities with attention to workmanship, coordination and quality." },
  { no: "05", title: "Finishing & Quality Review", text: "Reviewing finishing works and ensuring the completed space meets the agreed requirements." },
  { no: "06", title: "Final Handover", text: "Delivering the completed project to the client." },
];

// ── Principles ───────────────────────────────────────────────
export const principles = [
  { title: "Thoughtful Planning", text: "Every project starts with a clear understanding of requirements, scope and priorities before work begins on site." },
  { title: "Quality-Focused Execution", text: "Construction is carried out with attention to workmanship, materials and the standards agreed with the client." },
  { title: "Transparent Communication", text: "Clients are kept informed — of progress, decisions and anything that needs their attention." },
  { title: "Attention to Detail", text: "From structural elements to final finishes, the small things are treated as part of the whole." },
  { title: "End-to-End Project Coordination", text: "One accountable partner coordinating every stage, from planning to completion." },
  { title: "Commitment to Timely Delivery", text: "Schedules are planned realistically and followed through with discipline." },
];

// ── Enquiry options ──────────────────────────────────────────
export const budgetOptions = [
  "Below ₹50 Lakhs",
  "₹50 Lakhs – ₹1 Crore",
  "₹1 Crore – ₹3 Crores",
  "₹3 Crores – ₹10 Crores",
  "Above ₹10 Crores",
  "Not decided yet",
];
