export type PageId =
  | "home"
  | "collections"
  | "bespoke"
  | "academy"
  | "about"
  | "contact";

export type GarmentCategory =
  | "Agbada"
  | "Kaftan"
  | "Shirts & Casuals"
  | "Gowns";

export type GarmentEdition = "Bespoke" | "Ready-to-Wear";

export type PlateType = "agbada" | "kaftan" | "gown" | "shirt" | "casuals";

export interface CollectionPiece {
  id: string;
  title: string;
  category: GarmentCategory;
  edition: GarmentEdition;
  fabric: string;
  description: string;
  turnaround: string;
  availability: string;
  imageUrl?: string;
  plateType: PlateType;
  tone: "obsidian" | "indigo" | "bronze" | "linen";
  featured: boolean;
}

export interface AcademyTrack {
  id: string;
  code: string;
  title: string;
  duration: string;
  audience: string;
  featured?: boolean;
  highlights: string[];
}

export const WHATSAPP_NUMBER = "2348066886053";
export const PHONE_DISPLAY = "+234 806 688 6053";
export const PHONE_TEL = "+2348066886053";

export const BUSINESS_INFO = {
  tradeName: "ADEQUATE COUTURE",
  tagline: "Style. Craft. Excellence.",
  address: "No. 4 Onikoko Road, Panseke 111102, Abeokuta, Ogun State, Nigeria",
  shortAddress: "4 Onikoko Road, Panseke, Abeokuta",
  rating: "5.0",
  reviewCount: 41,
  linktreeUrl: "https://linktr.ee/adequatecouture2024",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=4+Onikoko+Rd+Panseke+Abeokuta+Nigeria",
  heroImage: "/src/assets/images/hero_couture_atelier_1796314312932.jpg",
  academyImage: "/src/assets/images/academy_fashion_training_1796314314693.jpg",
  hours: [
    { days: "Monday – Thursday", time: "8:00 AM – 6:00 PM" },
    { days: "Friday", time: "8:00 AM – 5:00 PM" },
    { days: "Saturday", time: "8:00 AM – 7:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
};

export const PAGE_TITLES: Record<PageId, string> = {
  home: "ADEQUATE COUTURE — Style. Craft. Excellence.",
  collections: "Collections | ADEQUATE COUTURE",
  bespoke: "Bespoke Services | ADEQUATE COUTURE",
  academy: "Fashion Academy | ADEQUATE COUTURE",
  about: "About | ADEQUATE COUTURE",
  contact: "Contact | ADEQUATE COUTURE",
};

export const COLLECTION_PIECES: CollectionPiece[] = [
  {
    id: "panseke-grand-agbada",
    title: "The Panseke Grand Agbada",
    category: "Agbada",
    edition: "Bespoke",
    fabric: "Heavyweight Cashmere-Wool & Hand Embroidery",
    description:
      "A regal three-piece Agbada with balanced shoulder drapery, intricate chest embroidery, crisp internal seam finishing, and tailored sokoto trousers.",
    turnaround: "7 – 14 Days",
    availability: "Made-to-Measure",
    imageUrl: "/src/assets/images/collection_agbada_royal_1796314314066.jpg",
    plateType: "agbada",
    tone: "obsidian",
    featured: true,
  },
  {
    id: "ogun-sovereign-kaftan",
    title: "Ogun Sovereign Kaftan",
    category: "Kaftan",
    edition: "Ready-to-Wear",
    fabric: "Fine Senator Wool with Concealed Placket",
    description:
      "Architectural two-piece Kaftan engineered with a sharp structured collar stand, tailored cuff geometry, and refined minimalist chest detailing.",
    turnaround: "Ready to Dispatch / 5 Days Custom",
    availability: "S – XXL & Custom",
    imageUrl: "/src/assets/images/collection_kaftan_sovereign_1796314315220.jpg",
    plateType: "kaftan",
    tone: "indigo",
    featured: true,
  },
  {
    id: "onikoko-heritage-gown",
    title: "Onikoko Heritage Gown",
    category: "Gowns",
    edition: "Bespoke",
    fabric: "Sculpted Silk Mikado & Beaded Lace",
    description:
      "Contoured occasion gown featuring internal bodice structure, clean waist seaming, and poised drape crafted for weddings and milestone galas.",
    turnaround: "7 – 14 Days",
    availability: "Made-to-Measure",
    imageUrl: "/src/assets/images/collection_heritage_gown_1796314314305.jpg",
    plateType: "gown",
    tone: "bronze",
    featured: true,
  },
  {
    id: "atelier-poplin-shirt",
    title: "Atelier Crisp Poplin & Linen Set",
    category: "Shirts & Casuals",
    edition: "Ready-to-Wear",
    fabric: "100% Cotton Poplin & Textured Linen",
    description:
      "Single-needle tailored shirts and structured casual separates with reinforced spread collars, clean French seams, and balanced everyday fit.",
    turnaround: "Ready to Dispatch / 3–5 Days Custom",
    availability: "S – XXL & Custom",
    imageUrl:
      "/src/assets/images/collection_poplin_shirt_casuals_1796314315047.jpg",
    plateType: "shirt",
    tone: "linen",
    featured: true,
  },
  {
    id: "ibara-ceremonial-agbada",
    title: "Ibara Royal Ceremonial Agbada",
    category: "Agbada",
    edition: "Bespoke",
    fabric: "Woven Aso-Oke & Damask Accents",
    description:
      "Statement ceremonial ensemble curated for grooms, chieftaincy events, and family celebrations with matched cap and thread colour coordination.",
    turnaround: "10 – 14 Days",
    availability: "Made-to-Measure",
    plateType: "agbada",
    tone: "indigo",
    featured: false,
  },
  {
    id: "abeokuta-weekend-casuals",
    title: "Abeokuta Weekend Two-Piece",
    category: "Shirts & Casuals",
    edition: "Ready-to-Wear",
    fabric: "Breathable Textured Linen-Cotton Blend",
    description:
      "Relaxed short-sleeve collar tunic paired with crisp tailored drawstring trousers for effortless warm-weather refinement.",
    turnaround: "Ready to Dispatch",
    availability: "S – XXL",
    plateType: "casuals",
    tone: "obsidian",
    featured: false,
  },
  {
    id: "lisabi-evening-gown",
    title: "Lisabi Sculpted Evening Gown",
    category: "Gowns",
    edition: "Ready-to-Wear",
    fabric: "Structured Crepe & Drape Satin",
    description:
      "Floor-length architectural silhouette with sculpted bodice seams and concealed rear closure, ready in standard sizes or custom alterations.",
    turnaround: "Ready to Dispatch / 7 Days Custom",
    availability: "S – XL & Custom",
    plateType: "gown",
    tone: "bronze",
    featured: false,
  },
  {
    id: "ivory-monarch-kaftan",
    title: "Ivory Monarch Tunic & Trouser",
    category: "Kaftan",
    edition: "Ready-to-Wear",
    fabric: "Crisp Italian Cashmere Finish",
    description:
      "Minimalist luxury Kaftan cut with clean side vents, reinforced pocket welts, and sharp topstitching throughout.",
    turnaround: "Ready to Dispatch / 5 Days Custom",
    availability: "S – XXL & Custom",
    plateType: "kaftan",
    tone: "linen",
    featured: false,
  },
];

export const CLIENT_REVIEWS = [
  {
    quote:
      "Even when you can’t decide on style or material, trust them to choose for you as they ensure their customers stand out. Timely delivery even at your doorstep.",
    author: "Bespoke Client",
    context: "Verified 5.0 Google Review",
  },
  {
    quote:
      "Top notch designs, timely, customer relations is excellent and awesome delivery service as well. You’d love to patronize Adequate Couture again and again.",
    author: "Returning Patron",
    context: "Verified 5.0 Google Review",
  },
  {
    quote:
      "Adequate Couture’s work is excellent, neat, well sewed. Hard working, passionate, and easily one of the best fashion designers I’ve worked with.",
    author: "Abeokuta Client",
    context: "Verified 5.0 Google Review",
  },
];

export const ACADEMY_TRACKS: AcademyTrack[] = [
  {
    id: "track-01",
    code: "01. Foundation",
    title: "Garment Construction Fundamentals",
    duration: "3 Months · Beginner Friendly",
    audience: "First-time learners building confident sewing & pattern skills.",
    highlights: [
      "Industrial & domestic sewing machine mastery",
      "Accurate 18-point anatomical body measurements",
      "Foundation block drafting (skirts, tops, trousers)",
      "Zippers, darts, seam allowances & neat lining",
      "Capstone project: 2 finished wearable garments",
    ],
  },
  {
    id: "track-02",
    code: "02. Comprehensive",
    title: "Intermediate Bespoke & Couture Mastery",
    duration: "6 Months · Most Popular",
    audience: "Aspiring designers mastering Nigerian menswear & occasion wear.",
    featured: true,
    highlights: [
      "Full menswear: Kaftan, Senator, Shirts & Agbada architecture",
      "Womenswear: Corsetry, structured bodices & occasion gowns",
      "Collar stands, hidden plackets & pocket geometry",
      "Fitting diagnostics & precision alteration techniques",
      "Portfolio showcase of 4 signature couture garments",
    ],
  },
  {
    id: "track-03",
    code: "03. Brand Launch",
    title: "Master Designer & Atelier Entrepreneurship",
    duration: "9 – 12 Months · Studio Mentorship",
    audience: "Graduates preparing to operate a profitable couture & RTW label.",
    highlights: [
      "Complete menswear & womenswear couture mastery",
      "Ready-to-Wear size grading & small-batch production",
      "Fabric sourcing, garment costing & pricing strategy",
      "Client relations, timelines & doorstep delivery operations",
      "Live Panseke atelier apprenticeship & graduation showcase",
    ],
  },
];

export interface AtelierHoursStatus {
  isOpen: boolean;
  label: string;
  detail: string;
}

export function getAtelierStatusWAT(): AtelierHoursStatus {
  try {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "Africa/Lagos",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    });
    const parts = fmt.formatToParts(new Date());
    const day = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
    const hour = parseInt(parts.find((p) => p.type === "hour")?.value ?? "9", 10);
    const minute = parseInt(
      parts.find((p) => p.type === "minute")?.value ?? "0",
      10
    );
    const timeDec = hour + minute / 60;

    if (["Mon", "Tue", "Wed", "Thu"].includes(day)) {
      const open = timeDec >= 8 && timeDec < 18;
      return {
        isOpen: open,
        label: open ? "Open Now" : "Closed Now",
        detail: open
          ? "Open today until 6:00 PM WAT"
          : "Mon–Thu hours: 8:00 AM – 6:00 PM WAT",
      };
    }
    if (day === "Fri") {
      const open = timeDec >= 8 && timeDec < 17;
      return {
        isOpen: open,
        label: open ? "Open Now" : "Closed Now",
        detail: open
          ? "Open today until 5:00 PM WAT"
          : "Friday hours: 8:00 AM – 5:00 PM WAT",
      };
    }
    if (day === "Sat") {
      const open = timeDec >= 8 && timeDec < 19;
      return {
        isOpen: open,
        label: open ? "Open Now" : "Closed Now",
        detail: open
          ? "Open today until 7:00 PM WAT"
          : "Saturday hours: 8:00 AM – 7:00 PM WAT",
      };
    }
    return {
      isOpen: false,
      label: "Closed Today",
      detail: "Closed Sundays · Opens Monday 8:00 AM WAT",
    };
  } catch {
    return {
      isOpen: true,
      label: "Mon–Sat",
      detail: "8:00 AM – 6:00 PM WAT",
    };
  }
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
