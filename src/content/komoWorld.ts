import { localise } from "./i18n";

/**
 * KOMO around the world: the About page's globe, before the close (the
 * owner, 21 December 2026). Since 22 December 2026 the section is split:
 * the globe on the left, and on the right each country's outlets, cities
 * and links, from the owner's "KOMO global stores map: content per country"
 * (Google Doc, 22 December 2026). No directions or opening hours (the
 * owner). The outlets are those the doc counts (Thailand's Rama 9 and
 * Westgate it marks TO CHECK, from a booking listing); links it marks TO
 * CHECK are left out; an outlet it says may not be open yet is shown as
 * opening soon.
 *
 * Counts are the open outlets. Singapore: the doc counts Great World City,
 * which the site's Locations page still lists as coming soon, so it is
 * shown here as opening soon too (Locations, src/content/locationsPage.ts).
 *
 * `label` is where the country's name sits, from its pin, in px on a
 * 640px globe (scaled with the globe): the Southeast Asian pins are close
 * together, so their names fan out on fine lines, as on the owner's map.
 */
export type KomoOutlet = {
  name: string;
  /** As the doc gives it, in the country's own spelling (not translated). */
  address: string;
  /** Not open yet, or not yet confirmed open. */
  soon?: boolean;
};

export type KomoLink = {
  kind: "website" | "instagram" | "facebook" | "tiktok" | "line" | "whatsapp" | "hotline" | "links";
  href: string;
  /** For a phone line, the number shown. */
  text?: string;
};

export type KomoPlace = {
  id: string;
  name: string;
  /** The cities the outlets are in, in small type. */
  cities: string;
  /** Latitude, longitude. */
  location: [number, number];
  label: [number, number];
  /** KOMO's Global HQ (Singapore). */
  hq?: boolean;
};

export const komoWorld = {
  heading: "KOMO around the world",
  lead: "Singapore is home to KOMO’s global headquarters. You’ll also find our studios in Malaysia, Thailand, Vietnam, Indonesia and Brazil.",
  hq: "Global headquarters",
  /** "{n}" is the number of studios open; "{n}" in `soonCount` those to come. */
  outlet: "{n} studio open",
  outlets: "{n} studios open",
  soonCount: ", {n} coming soon",
  soon: "Opening soon",
  linksHeading: "Find KOMO online",
  linkNames: {
    website: "Website",
    instagram: "Instagram",
    facebook: "Facebook",
    tiktok: "TikTok",
    line: "LINE",
    whatsapp: "WhatsApp",
    hotline: "Hotline",
    links: "All links",
  } satisfies Record<KomoLink["kind"], string>,
  /** Beneath the panel: when the details were gathered, and from where. */
  asOf: "Opening hours and studio details can change. Check with the studio before travelling.",
  places: [
    {
      id: "singapore",
      name: "Singapore",
      cities: "Singapore",
      location: [1.3521, 103.8198],
      label: [-46, 100],
      hq: true,
    },
    {
      id: "malaysia",
      name: "Malaysia",
      cities: "Kuala Lumpur, Petaling Jaya (Selangor), Klang (Selangor) and George Town (Penang)",
      location: [3.139, 101.6869],
      label: [-128, 34],
    },
    {
      id: "thailand",
      name: "Thailand",
      cities: "Bangkok and Nonthaburi",
      location: [13.7563, 100.5018],
      label: [-104, -64],
    },
    {
      id: "vietnam",
      name: "Vietnam",
      cities: "Ho Chi Minh City",
      location: [10.8231, 106.6297],
      label: [96, -70],
    },
    {
      id: "indonesia",
      name: "Indonesia",
      cities: "Jakarta, Tangerang and Surabaya",
      location: [-6.2088, 106.8456],
      label: [118, 18],
    },
    {
      id: "brazil",
      name: "Brazil",
      cities: "São Paulo",
      location: [-23.5505, -46.6333],
      label: [0, -84],
    },
  ] as KomoPlace[],
};

// The Chinese site (src/content/i18n.ts).
localise({ komoWorld });

/** Each country's outlets: names and addresses as the doc gives them, never
    translated (so kept apart from `komoWorld`). */
export const komoOutlets: Record<string, KomoOutlet[]> = {
  singapore: [
    { name: "KOMO LANDMARK Orchard", address: "501 Orchard Road, #03-03A, Singapore 238880" },
    { name: "KOMO One Holland Village", address: "7 Holland Village Way, #03-11, Singapore 275748" },
    { name: "KOMO Great World", address: "Great World, 1 Kim Seng Promenade, Singapore 237994", soon: true },
  ],
  malaysia: [
    { name: "KOMO Sri Petaling", address: "76-1, Jalan Radin Tengah, Bandar Baru Sri Petaling, 57000 Kuala Lumpur" },
    {
      name: "KOMO Pavilion Bukit Jalil",
      address: "Lot 5.11.00, Level 5 (Pink Zone), Pavilion Bukit Jalil, Persiaran Jalil 8, Bandar Bukit Jalil, 57000 Kuala Lumpur",
    },
    {
      name: "KOMO 1 Utama",
      address: "Lot S116B, 1 Utama Shopping Centre, 1 Lebuh Bandar Utama, Bandar Utama, 47800 Petaling Jaya, Selangor",
    },
    {
      name: "KOMO Sunway Nexis",
      address: "Unit D-GF-08, Sunway Nexis, No. 1, Jalan PJU 5/1, Kota Damansara, Petaling Jaya, Selangor",
    },
    {
      name: "KOMO AEON Bukit Tinggi",
      address: "Lot S18, 2nd Floor, AEON Bukit Tinggi Shopping Centre, No. 1 Persiaran Batu Nilam 1/KS6, Bandar Bukit Tinggi 2, Klang",
    },
    { name: "KOMO Gurney Plaza", address: "170-04-53/53A, Gurney Plaza, 170 Gurney Drive, 10250 George Town, Penang" },
    {
      name: "KOMO Sunway Velocity Mall",
      address: "Lot 4-41A, Lingkaran SV, Jalan Cheras, 55100 Kuala Lumpur",
      soon: true,
    },
  ],
  thailand: [
    { name: "KOMO Central World", address: "Room B503/1, 5th Floor, Central World, 999/9 Rama I Rd, Bangkok 10330" },
    { name: "KOMO Central Rama 9", address: "5th Floor, Central Rama 9, Bangkok" },
    { name: "KOMO Central Westgate", address: "Central Westgate, Bang Yai, Nonthaburi" },
  ],
  vietnam: [
    {
      name: "KOMO Thiso Mall Sala",
      address: "Tầng 1 (L1-26), Cổng Hoàng Thế Thiện, 10 Mai Chí Thọ, P. An Khánh, TP. Hồ Chí Minh",
    },
    { name: "KOMO Crescent Mall", address: "Tầng 3 (3F-51A), 101 Tôn Dật Tiên, Phú Mỹ Hưng, P. Tân Mỹ, TP. Hồ Chí Minh" },
    {
      name: "KOMO Vincom Đồng Khởi",
      address: "Tầng B1 (B1-32B2), 72 Lê Thánh Tôn, Phường Sài Gòn, TP. Hồ Chí Minh",
      soon: true,
    },
  ],
  indonesia: [
    {
      name: "KOMO PIK Avenue",
      address: "PIK Avenue Mall, 1F Unit B10, Jl. Pantai Indah Utara 1, Kamal Muara, Penjaringan, Jakarta Utara 14460",
    },
    {
      name: "KOMO PIK Plaza",
      address: "The Plaza Metro Broadway, Jl. Pantai Indah Utara 2 No.3 Blok 9AC, Kapuk Muara, Penjaringan, Jakarta Utara 14460",
    },
    {
      name: "KOMO Summarecon Mall Serpong",
      address: "Summarecon Mall Serpong, Pakulonan Barat, Kelapa Dua, Kabupaten Tangerang, Banten 15810",
    },
    {
      name: "KOMO Pakuwon Mall (Surabaya Barat)",
      address: "Jl. Pakuwon Trade Center No.2, 1F 117-119, Lontar, Wiyung, Surabaya, Jawa Timur 60227",
    },
  ],
  brazil: [
    {
      name: "KOMO Morumbi",
      address: "R. Oscar Rodrigues Cajado Filho, 170, Vila São Francisco, São Paulo, SP, 04710-190",
    },
    {
      name: "KOMO Ibirapuera Shopping",
      address: "Av. Ibirapuera, 3103, Piso Jurupis, Loja J053, Indianópolis, São Paulo, SP, 04088-005",
    },
  ],
};

/** Each country's website and accounts (the doc's links marked TO CHECK are
    left out). Singapore's website is this site. */
export const komoLinks: Record<string, KomoLink[]> = {
  singapore: [
    { kind: "instagram", href: "https://www.instagram.com/komowellnesssg/" },
    { kind: "facebook", href: "https://www.facebook.com/komowellness.sg" },
    { kind: "tiktok", href: "https://www.tiktok.com/@komowellness.sg" },
    { kind: "whatsapp", href: "https://wa.me/6580877376", text: "+65 8087 7376" },
  ],
  malaysia: [{ kind: "website", href: "https://my.komowellness.com/home" }],
  thailand: [
    { kind: "website", href: "https://th.komowellness.com/home" },
    { kind: "tiktok", href: "https://www.tiktok.com/@komowellness.th" },
    { kind: "line", href: "https://page.line.me/095qzwlx" },
  ],
  vietnam: [
    { kind: "website", href: "https://vn.komowellness.com" },
    { kind: "hotline", href: "tel:+84862030286", text: "0862 030 286" },
  ],
  indonesia: [
    { kind: "website", href: "https://id.komowellness.com/home" },
    { kind: "instagram", href: "https://www.instagram.com/komowellness.id" },
    { kind: "facebook", href: "https://www.facebook.com/profile.php?id=61587304300218" },
    { kind: "tiktok", href: "https://www.tiktok.com/@komowellness.id" },
    { kind: "links", href: "https://linktr.ee/komowellnessid" },
  ],
  brazil: [
    { kind: "website", href: "https://br.komowellness.com/" },
    { kind: "instagram", href: "https://www.instagram.com/komowellness/" },
    { kind: "facebook", href: "https://www.facebook.com/profile.php?id=61581535585094" },
    { kind: "tiktok", href: "https://www.tiktok.com/@komo_wellness" },
    { kind: "whatsapp", href: "https://wa.me/5511910565265", text: "+55 11 91056-5265" },
  ],
};
