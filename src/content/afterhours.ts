/**
 * THAILAND — THE AFTER HOURS CLUB. Journey 5's page.
 *
 * All copy for the "afterhours" page variant lives here; components read, they
 * never hold words. Design notes: docs/thailand-after-hours-design.md.
 *
 * ─── THE ONE RULE ───────────────────────────────────────────────────────────
 * CONFIRMED by the brief, and stated flat:
 *   - the four chapters: PHUKET, PHI PHI, KRABI, THE FULL MOON PARTY on Koh
 *     Phangan (Haad Rin Beach)
 *   - the route (set by the team): 20th Krabi · 21st–22nd Koh Samui, the Full
 *     Moon Party on the 22nd · 23rd–24th Krabi and the Phi Phi tour · 25th
 *     Phuket · 26th home. See `itinerary`.
 *   - the experiences named per chapter
 *   - the inclusion CATEGORIES (stays, transfers, activities, trip leader,
 *     group experiences)
 *
 * NOT CONFIRMED, and never invented:
 *   - dates, duration, price, seat count      → `trip.*.confirmed: false`
 *   - the night-by-night split                 → `week.confirmed: false`, shown
 *                                                as a DRAFT ROUTE on the page
 *   - the final inclusions list                → `included.confirmed: false`
 *   - anything about the party itself beyond what it is: no ticket, venue,
 *     bar, set time or package is named anywhere.
 *
 * Flip a `confirmed` flag only once the owner has signed the fact off; the
 * components switch their wording on it.
 * ────────────────────────────────────────────────────────────────────────────
 */

import type { MediaSlot, PhotoCredit } from "@/content/bir";

export type { MediaSlot };

/* ------------------------------------------------------------------ */
/* credits                                                             */
/* ------------------------------------------------------------------ */

/**
 * ─── WHAT IS SHOWN AS A PLACE, AND WHAT IS NOT ──────────────────────────────
 * PLACE frames (Kalim Beach and Old Town in Phuket, the Phi Phi aerial, the
 * Krabi sea stack and longtail) were recorded at those places by their
 * photographers — see public/photos/home/PHOTOS.md and
 * public/photos/thailand/days/PHOTOS.md.
 *
 * MOMENT frames (the pool, every party frame, the lasers) are mood, not
 * venue. None is captioned or alt-texted as Haad Rin or as a stay we book,
 * and the Full Moon chapter says so on screen.
 */
const UNSPLASH = { license: "Unsplash License", licenseUrl: "https://unsplash.com/license" };
const PEXELS = { license: "Pexels License", licenseUrl: "https://www.pexels.com/license/" };
const CC_BY_4 = { license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/" };
const MIXKIT = { license: "Mixkit Free License", licenseUrl: "https://mixkit.co/license/#videoFree" };
const COMMONS = "https://commons.wikimedia.org/wiki/File:";

export const photos = {
  kalim: { file: "/photos/home/thailand-kalim.jpg", title: "Kalim Beach, Phuket", author: "Ivan Ragozin", ...UNSPLASH, source: "https://unsplash.com/photos/QqD5zsQL16U" },
  oldtown: { file: "/photos/home/thailand-oldtown.jpg", title: "Old Phuket Town at night", author: "Vaskar Sam", ...UNSPLASH, source: "https://unsplash.com/photos/JKbVkKzI0TM" },
  krabiSunset: { file: "/photos/home/thailand-krabi.jpg", title: "Longtail at sunset, Krabi", author: "Andreas M", ...UNSPLASH, source: "https://unsplash.com/photos/YbnJy7-nqpc" },
  krabiStack: { file: "/photos/thailand/days/day-01.jpg", title: "Limestone sea stack off a Krabi beach", author: "Atlantic Ambience", ...PEXELS, source: "https://www.pexels.com/photo/1006340/" },
  phiphiAerial: { file: "/photos/thailand/days/day-02.jpg", title: "Aerial over the Phi Phi islands", author: "Dan Voican", ...PEXELS, source: "https://www.pexels.com/photo/14531486/" },
  longtail: { file: "/photos/thailand/water.jpg", title: "Longtail boat beneath a limestone cliff", author: "Ali Kazal", ...PEXELS, source: "https://www.pexels.com/photo/31029487/" },
  // ── moment: parties elsewhere, never labelled as Haad Rin ──
  beams: { file: "/photos/srilanka/party-jungle-beams.jpg", title: "Night party, dancing, Koh Chang, Thailand", author: "Vyacheslav Argenberg", ...CC_BY_4, source: `${COMMONS}Night_party,_dancing,_Koh_Chang,_Thailand.jpg` },
  beachNight: { file: "/photos/srilanka/party-beach-bar.jpg", title: "People dancing on the beach at night, Gili Trawangan, Indonesia", author: "Vyacheslav Argenberg", ...CC_BY_4, source: `${COMMONS}People_dancing_on_the_beach_at_night,_Gili_Trawangan_(island),_Indonesia.jpg` },
  techno: { file: "/photos/srilanka/party-beams.jpg", title: "Night techno party, dancing, Koh Chang, Thailand", author: "Vyacheslav Argenberg", ...CC_BY_4, source: `${COMMONS}Night_techno_party,_dancing,_Koh_Chang,_Thailand.jpg` },
} satisfies Record<string, PhotoCredit>;

/**
 * Clips. The /videos/thailand/chaos/ set was sourced from Pexels for the
 * Thailand × EDC page (commercial use and self-hosting permitted, no
 * attribution required); its individual photographers were not recorded, so
 * they are credited at licence level. The party clips are Mixkit Free.
 */
export const footage = {
  pool: { file: "/videos/thailand/chaos/pool.mp4", title: "Resort pool under palms", author: "Pexels contributor", ...PEXELS, source: "https://www.pexels.com/videos/" },
  aerial: { file: "/videos/thailand/chaos/aerial.mp4", title: "Aerial drift over a tropical coastline", author: "Pexels contributor", ...PEXELS, source: "https://www.pexels.com/videos/" },
  water: { file: "/videos/thailand/chaos/water.mp4", title: "Longtail between limestone cliffs", author: "Pexels contributor", ...PEXELS, source: "https://www.pexels.com/videos/" },
  krabi: { file: "/videos/thailand/chaos/krabi.mp4", title: "Aerial over the Railay peninsula, Krabi", author: "Pexels contributor", ...PEXELS, source: "https://www.pexels.com/videos/" },
  sunrise: { file: "/videos/thailand/chaos/sunrise.mp4", title: "Low sun over breaking waves", author: "Pexels contributor", ...PEXELS, source: "https://www.pexels.com/videos/" },
  drop: { file: "/videos/thailand/chaos/drop.mp4", title: "Laser beams over a night crowd", author: "Pexels contributor", ...PEXELS, source: "https://www.pexels.com/videos/" },
  crowd: { file: "/videos/srilanka/party-crowd.mp4", title: "People dancing at a night club", author: "Mixkit", ...MIXKIT, source: "https://mixkit.co/free-stock-video/people-dancing-at-a-night-club-4344/" },
} satisfies Record<string, PhotoCredit>;

const still = (c: PhotoCredit, alt: string, focus = "50% 50%"): MediaSlot => ({ image: c.file, alt, focus });
const clip = (c: PhotoCredit, alt: string, focus = "50% 50%"): MediaSlot => ({
  video: c.file,
  image: c.file.replace(/\.mp4$/, "-poster.jpg"),
  alt,
  focus,
});

/* ------------------------------------------------------------------ */
/* the trip                                                            */
/* ------------------------------------------------------------------ */

/**
 * The facts block. Every field that is not yet decided carries its own
 * `confirmed: false` and the line the page shows instead. The Full Moon Party
 * follows the lunar calendar, so the moon set the dates: 20–26 January 2027,
 * with the full moon on the 22nd. Price is still to be signed off.
 */
export const trip = {
  name: "THAILAND",
  campaign: "THE AFTER HOURS CLUB",
  route: ["KRABI", "KOH SAMUI", "KOH PHANGAN", "PHI PHI", "PHUKET"] as const,
  dates: { confirmed: true, value: "20 — 26 JAN", long: "20 JAN 2027 — 26 JAN 2027", pending: "" },
  duration: { confirmed: true, value: "7 DAYS · 6 NIGHTS", pending: "" },
  price: { confirmed: false, value: "", pending: "Shared on request" },
} as const;

/* ------------------------------------------------------------------ */
/* section order                                                       */
/* ------------------------------------------------------------------ */

const ORDER = ["premise", "journey", "week", "included", "why", "cast", "application"] as const;
export function ahIndex(key: (typeof ORDER)[number]): string {
  return String(ORDER.indexOf(key) + 1).padStart(2, "0");
}

/* ------------------------------------------------------------------ */
/* hero                                                                */
/* ------------------------------------------------------------------ */

export const hero = {
  kicker: "PLOT TWIST PRESENTS · A JOURNEY IN FOUR CHAPTERS",
  country: "THAILAND",
  title: ["THE AFTER", "HOURS CLUB"] as const,
  line: "Krabi, Samui, Phi Phi and Phuket by day. A full moon on Koh Phangan in the middle of it.",
  cta: { label: "GET INTO THE PLOT", href: "#apply" },
  secondary: { label: "THE WEEK", href: "#week" },
  /**
   * The montage: two cuts of one film, 16:9 and 9:16, cut from the clips in
   * `footage` (water → Railay → reef → pool → shore → lasers → the party).
   * Day into night, so it ends where the trip does. Recipe in
   * public/videos/thailand/afterhours/VIDEOS.md.
   */
  video: {
    wide: { src: "/videos/thailand/afterhours/hero.mp4", poster: "/videos/thailand/afterhours/hero-poster.jpg" },
    tall: { src: "/videos/thailand/afterhours/hero-tall.mp4", poster: "/videos/thailand/afterhours/hero-tall-poster.jpg" },
    alt: "A longtail between limestone cliffs, Railay from the air, a turquoise reef, a pool under palms, a golden shore, then a party at night",
  },
} as const;

/* ------------------------------------------------------------------ */
/* the premise                                                         */
/* ------------------------------------------------------------------ */

export const premise = {
  label: "THE PREMISE",
  lines: ["This isn't a tour.", "It's four worlds,", "one crew,", "and one very big night."] as const,
  body: "Every chapter has its own light, its own pace and its own best hour. We move between them together, so the trip plays like a film instead of a checklist.",
  scribble: "the moon picked the dates.",
} as const;

/* ------------------------------------------------------------------ */
/* the four chapters                                                   */
/* ------------------------------------------------------------------ */

export type ChapterId = "phuket" | "phiphi" | "krabi" | "fullmoon";

export type Chapter = {
  id: ChapterId;
  n: string;
  /** What the navigator and the route call it. */
  name: string;
  /** The place line under the title. */
  place: string;
  /** The chapter's light — every chapter has its own hour. */
  light: string;
  mood: string;
  /** Accent on dark grounds (navigator, the four doors). Brand pink and white only. */
  tone: string;
  /** The same chapter's mark on a light ground (the week table, the map). */
  mark: string;
  /** The opener's title; may differ from `name`. */
  title: readonly string[];
  /** The one line that carries you out of the last chapter and into this one. */
  bridge: string;
  line: string;
  experiences: readonly { k: string; v: string }[];
  /** Where the group goes next and how. Null on the finale. */
  next: { to: string; how: string } | null;
  opener: MediaSlot;
  /** Only the finale has one: the frame its door starts on. */
  dusk?: MediaSlot;
  frames: readonly MediaSlot[];
};

export const chapters: readonly Chapter[] = [
  {
    id: "phuket",
    n: "01",
    name: "PHUKET",
    place: "THE ANDAMAN COAST",
    light: "GOLDEN HOUR",
    mood: "Tropical, loud, golden",
    tone: "#FF4F87",
    mark: "#FF4F87",
    title: ["PHUKET"],
    bridge: "First, the sun.",
    line: "The opening scene. Warm water, beach clubs by day, a sunset session to meet everyone properly, and the first night out together.",
    experiences: [
      { k: "THE WELCOME", v: "The night the crew meets properly" },
      { k: "BEACH CLUBS", v: "Long afternoons by the sea" },
      { k: "POOL PARTIES", v: "Music, sun, nobody checking the time" },
      { k: "SUNSET SESSIONS", v: "Golden hour on the west coast" },
      { k: "NIGHTLIFE", v: "Phuket after dark" },
    ],
    next: null,
    opener: still(photos.kalim, "A pink and orange sunset over a rocky beach in Phuket", "50% 60%"),
    frames: [
      clip(footage.pool, "A resort pool under tall palms", "50% 48%"),
      still(photos.oldtown, "Old Phuket Town at night, a lit clock tower and colonial shopfronts", "50% 50%"),
    ],
  },
  {
    id: "phiphi",
    n: "02",
    name: "PHI PHI",
    place: "KOH PHI PHI",
    light: "FULL SUN",
    mood: "Turquoise, cinematic, surreal",
    tone: "#FFB3CC",
    mark: "#FFB3CC",
    title: ["PHI", "PHI"],
    bridge: "Leave the party on the pier.",
    line: "The party fades behind you. Limestone walls, water you can see the bottom of, and a longtail to take you through all of it.",
    experiences: [
      { k: "MAYA BAY", v: "The bay everyone has seen, seen properly" },
      { k: "PILEH LAGOON", v: "Emerald water inside a ring of cliffs" },
      { k: "LONGTAIL BOATS", v: "The only way to move here" },
      { k: "ISLAND-HOPPING", v: "Beaches, coves and the stops without names" },
      { k: "THE VIEWPOINT", v: "The whole island from above" },
    ],
    next: null,
    opener: clip(footage.aerial, "An aerial drift over turquoise shallows and a green coastline", "18% 50%"),
    frames: [
      still(photos.phiphiAerial, "The Phi Phi islands from the air: cliffs, dense green and turquoise water dotted with boats", "50% 58%"),
      clip(footage.water, "A longtail boat crossing turquoise water between limestone cliffs", "50% 50%"),
      still(photos.longtail, "A wooden longtail moored in clear water beneath a limestone cliff", "50% 50%"),
    ],
  },
  {
    id: "krabi",
    n: "03",
    name: "KRABI",
    place: "RAILAY & THE FOUR ISLANDS",
    light: "LAST LIGHT",
    mood: "Raw, green, vertical",
    tone: "#FFFFFF",
    mark: "#2B0F1C",
    title: ["KRABI"],
    bridge: "Back to the mainland. Then up.",
    line: "Rawer, greener, taller. Cliffs straight out of the sea, beaches you can only reach by boat, and the best sunset of the week.",
    experiences: [
      { k: "RAILAY BEACH", v: "Cut off by cliffs, reached by longtail" },
      { k: "FOUR ISLANDS", v: "A day on the water between them" },
      { k: "HIDDEN BEACHES", v: "The ones the road doesn't go to" },
      { k: "SUNSET", v: "Limestone, longtails, last light" },
      { k: "EXPLORING", v: "Caves, cliffs and whatever's round the corner" },
    ],
    next: null,
    opener: clip(footage.krabi, "An aerial over the Railay peninsula: limestone towers, a white beach and clear water", "50% 50%"),
    frames: [
      still(photos.krabiSunset, "A longtail boat on the sand at sunset, the sun low over the sea", "50% 55%"),
      still(photos.krabiStack, "A limestone sea stack off a Krabi beach, one longtail moored in green water", "40% 50%"),
    ],
  },
  {
    id: "fullmoon",
    n: "04",
    name: "THE FULL MOON PARTY",
    place: "HAAD RIN BEACH · KOH PHANGAN",
    light: "AFTER HOURS",
    mood: "Neon, electric, unforgettable",
    tone: "#FF2E8A",
    mark: "#FF2E8A",
    title: ["THE FULL", "MOON PARTY"],
    bridge: "Then the sun goes down for good.",
    line: "One beach, one moon, and the whole island on the sand. The night the whole week has been building to.",
    experiences: [
      { k: "THE FULL MOON PARTY", v: "Haad Rin Beach, Koh Phangan" },
      { k: "NEON BODY PAINT", v: "Everyone glows. That's the rule." },
      { k: "BEACH NIGHTLIFE", v: "The whole shoreline turns into a dance floor" },
      { k: "MUSIC & DANCING", v: "On the sand, under the moon" },
    ],
    next: null,
    opener: clip(footage.crowd, "A crowd dancing under pink club light", "30% 50%"),
    /** The last daylight of the trip, which the night closes over. */
    dusk: still(photos.krabiSunset, "A longtail on the sand at sunset", "50% 55%"),
    frames: [
      still(photos.beachNight, "People dancing on a beach at night under strings of coloured light", "50% 50%"),
      still(photos.beams, "Beams of light cutting through haze above a crowd at an outdoor night party", "50% 45%"),
      clip(footage.drop, "Light beams over a crowd at an open-air night party", "60% 50%"),
    ],
  },
];

/** Said on screen in the finale, because the pictures are mood. */
export const fullMoonNote =
  "The party is Haad Rin's, not ours: it's a public beach party held around the full moon. Pictures here are mood, not Haad Rin. What we cover on the night is confirmed in writing before you pay.";

/* ------------------------------------------------------------------ */
/* the route                                                           */
/* ------------------------------------------------------------------ */

/**
 * The route is set: 20th to 26th, seven days. Krabi in, across to Koh Samui
 * for two nights (the Full Moon Party on Koh Phangan is the second of them),
 * back to the Andaman for Krabi and Phi Phi, a last night in Phuket, home.
 *
 * Fixed: the order, the dates, where each night is slept and the moves.
 * Filled in by us and labelled on the page as such: which beat lands at which
 * hour inside a day. No venue, operator, set time or ticket is claimed for
 * anything not confirmed. The month is not named yet.
 */
export const week = {
  confirmed: true,
  pending: "The route and the nights are set. Timings inside each day are confirmed closer to departure.",
  map: {
    seas: { west: "ANDAMAN SEA", east: "GULF OF THAILAND" },
    note: "Not to scale.",
  },
} as const;

/* ------------------------------------------------------------------ */
/* the itinerary                                                       */
/* ------------------------------------------------------------------ */

/** Each day's colours. The four chapters' grounds, plus Samui's soft pink. */
export type DayGround = "krabi" | "samui" | "fullmoon" | "phiphi" | "phuket";

export type ItineraryDay = {
  day: string;
  /** Day of the month. The month itself is not named yet. */
  date: string;
  ground: DayGround;
  /** The small label at the top of the card. */
  tag: string;
  title: string;
  where: string;
  /** The tile's two-word place. */
  short: string;
  beats: readonly { when: "MORNING" | "DAY" | "GOLDEN HOUR" | "AFTER DARK" | "LATE"; what: string }[];
  /** The "oh wow, we're doing that too" tags. */
  chips?: readonly string[];
  stay: string;
  move?: { how: string; mode: "ferry" | "boat" | "road" | "flight" };
  peak?: boolean;
  slot: MediaSlot;
  scribble: string;
};

export const itinerary = {
  kicker: "THE ITINERARY · DAY BY DAY",
  title: ["SEVEN DAYS.", "ONE MOON."],
  sub: "Two seas, five islands and coasts, one full moon. Scroll the deck.",
  stats: [
    { n: "07", k: "DAYS" },
    { n: "05", k: "STOPS" },
    { n: "02", k: "SEAS" },
    { n: "01", k: "FULL MOON" },
  ],
  days: [
    {
      day: "01", date: "20", ground: "krabi", tag: "PHUKET → KRABI · ARRIVAL", title: "TOUCHDOWN", where: "PHUKET → KRABI", short: "KRABI",
      beats: [
        { when: "DAY", what: "Land in Phuket. Your trip leader is waiting at arrivals" },
        { when: "DAY", what: "Road to Krabi: windows down, limestone cliffs rising out of the green" },
        { when: "DAY", what: "Check in, first swim, first cold drink" },
        { when: "GOLDEN HOUR", what: "First sunset between the limestone" },
        { when: "AFTER DARK", what: "The social dinner: one long table, everyone meets properly" },
        { when: "AFTER DARK", what: "Then the first night out: Ao Nang's beach bars" },
      ],
      chips: ["PHUKET → KRABI","SOCIAL DINNER","FIRST NIGHT OUT"],
      stay: "Krabi", move: { how: "Land in Phuket, then the road to Krabi", mode: "road" }, slot: still(photos.krabiStack, "A limestone sea stack off a Krabi beach, one longtail moored in green water", "40% 50%"), scribble: "hi, strangers",
    },
    {
      day: "02", date: "21", ground: "samui", tag: "KOH SAMUI · THE GULF", title: "COAST TO COAST", where: "KRABI → KOH SAMUI", short: "SAMUI",
      beats: [
        { when: "MORNING", what: "Last Krabi swim, breakfast, then the road across to the Gulf coast" },
        { when: "DAY", what: "Ferry over to Koh Samui" },
        { when: "GOLDEN HOUR", what: "Chaweng Beach: first look at the other sea" },
        { when: "AFTER DARK", what: "Dinner, then Soi Green Mango" },
        { when: "AFTER DARK", what: "Then Sound Club: Samui's big night out" },
      ],
      chips: ["FERRY TO SAMUI","GREEN MANGO","SOUND CLUB"],
      stay: "Koh Samui", move: { how: "Road to the Gulf coast, then the ferry", mode: "ferry" },
      slot: clip(footage.aerial, "An aerial drift over turquoise shallows and a green coastline", "18% 50%"), scribble: "andaman → gulf",
    },
    {
      day: "03", date: "22", ground: "fullmoon", tag: "KOH PHANGAN · AFTER HOURS", title: "THE FULL MOON PARTY", where: "KOH SAMUI → HAAD RIN · KOH PHANGAN", short: "FULL MOON", peak: true,
      beats: [
        { when: "DAY", what: "A slow Samui morning, then the sights: Big Buddha, Wat Plai Laem, the Hin Ta Hin Yai rocks" },
        { when: "DAY", what: "Fisherman's Village in Bophut for lunch" },
        { when: "GOLDEN HOUR", what: "Neon body paint, then the boat across to Koh Phangan" },
        { when: "AFTER DARK", what: "Haad Rin Beach under the full moon" },
        { when: "LATE", what: "The return ferry from Koh Phangan, on the full moon night itself" },
      ],
      chips: ["FULL MOON","BODY PAINT","HAAD RIN","BOAT BACK TO SAMUI"],
      stay: "Koh Samui", move: { how: "Across to Koh Phangan, and the return ferry the same night", mode: "boat" },
      slot: still(photos.beams, "Beams of light cutting through haze above a night crowd", "50% 45%"), scribble: "the one we came for",
    },
    {
      day: "04", date: "23", ground: "krabi", tag: "KRABI · LAST LIGHT", title: "BACK TO THE ANDAMAN", where: "KOH SAMUI → KRABI", short: "KRABI",
      beats: [
        { when: "MORNING", what: "Ferry back to the mainland, road across to Krabi" },
        { when: "DAY", what: "Longtail to Railay: Phra Nang Cave Beach and the cliff viewpoint" },
        { when: "GOLDEN HOUR", what: "Railay at sunset, cliffs on both sides" },
        { when: "AFTER DARK", what: "Dinner at the Ao Nang night market" },
        { when: "AFTER DARK", what: "Then the beach bars, with the crew" },
      ],
      chips: ["LONGTAIL TO RAILAY","VIEWPOINT","NIGHT MARKET"],
      stay: "Krabi", move: { how: "Ferry to the mainland, then the road to Krabi", mode: "road" },
      slot: still(photos.krabiSunset, "A longtail boat on the sand at sunset, the sun low over the sea", "50% 55%"), scribble: "best sunset of the week",
    },
    {
      day: "05", date: "24", ground: "phiphi", tag: "PHI PHI · FULL SUN", title: "THE PHI PHI TOUR", where: "KRABI → PHI PHI", short: "PHI PHI",
      beats: [
        { when: "MORNING", what: "Longtail boat out from the beach: it is a proper boat day" },
        { when: "DAY", what: "Maya Bay, the Phi Phi cove from the postcards" },
        { when: "DAY", what: "Pileh Lagoon: swim in the water that glows green" },
        { when: "DAY", what: "Snorkelling over the reef at Monkey Beach and Viking Cave" },
        { when: "GOLDEN HOUR", what: "Back across the water as the light goes" },
        { when: "AFTER DARK", what: "Last night in Krabi: beach bars and one more song" },
      ],
      chips: ["LONGTAIL TO PHI PHI","MAYA BAY","SNORKELLING","LAGOON SWIM"],
      stay: "Krabi", move: { how: "Out to Phi Phi by boat, and back", mode: "boat" },
      slot: still(photos.phiphiAerial, "The Phi Phi islands from the air, turquoise water dotted with boats", "50% 58%"), scribble: "water you can see through",
    },
    {
      day: "06", date: "25", ground: "phuket", tag: "PHUKET · GOLDEN HOUR", title: "THE LAST NIGHT", where: "KRABI → PHUKET", short: "PHUKET",
      beats: [
        { when: "MORNING", what: "Road to Phuket, a slow brunch" },
        { when: "DAY", what: "Explore Old Phuket Town, the Sino-Portuguese streets and street food" },
        { when: "DAY", what: "Big Buddha and the Promthep Cape viewpoint" },
        { when: "GOLDEN HOUR", what: "The sunset session on the west coast" },
        { when: "AFTER DARK", what: "Dinner in Patong, then the last night out: Illuzion" },
        { when: "LATE", what: "Walking Street chaos: Bangla Road till the lights come up" },
      ],
      chips: ["OLD TOWN","BIG BUDDHA","ILLUZION","WALKING STREET"],
      stay: "Phuket", move: { how: "Road to Phuket", mode: "road" },
      slot: still(photos.kalim, "A pink and orange sunset over a rocky Phuket beach", "50% 60%"), scribble: "one more song",
    },
    {
      day: "07", date: "26", ground: "phuket", tag: "PHUKET · THE WAY HOME", title: "THE MORNING AFTER", where: "PHUKET → HOME", short: "HOME",
      beats: [
        { when: "DAY", what: "Slow breakfast, last swim, the flight home" },
      ],
      stay: "Home", move: { how: "Fly home from Phuket", mode: "flight" },
      slot: clip(footage.pool, "A resort pool under tall palms", "50% 48%"), scribble: "same crew, next plot?",
    },
  ] as const satisfies readonly ItineraryDay[],
};

/* ------------------------------------------------------------------ */
/* included                                                            */
/* ------------------------------------------------------------------ */

export const included = {
  label: "WHAT'S INCLUDED",
  headline: "The plot is handled. You just show up.",
  confirmed: false,
  pending: "This list is being finalised with the price. You get the final version in writing before you pay anything.",
  items: [
    { k: "STAYS", v: "3 and 4-star luxury properties in every chapter, shared rooms, breakfast on the house" },
    { k: "TRANSFERS", v: "Every move on the route: Phuket airport to Krabi, on to Samui, across to Koh Phangan and back on the full moon night, then Krabi and Phuket" },
    { k: "MEALS", v: "Daily breakfast, the welcome social dinner and the group dinners named in the itinerary" },
    { k: "ACTIVITIES", v: "The Phi Phi tour by longtail boat: Maya Bay, Pileh Lagoon, snorkelling and the coves" },
    { k: "TRIP LEADER", v: "With the group from the first night to the last" },
    { k: "GROUP EXPERIENCES", v: "The welcome night, the sunset sessions, and the nights we plan together" },
  ],
  excluded: ["Flights to and from Thailand", "Drinks", "Meals other than those mentioned in the itinerary", "Club and party entries", "Personal expenses", "Travel insurance"],
} as const;

/* ------------------------------------------------------------------ */
/* why plot twist                                                      */
/* ------------------------------------------------------------------ */

export const why = {
  label: "WHY PLOT TWIST",
  lines: [
    { k: "EXPERIENCES,", v: "not sightseeing." },
    { k: "A CURATED CREW.", v: "Every seat is cast." },
    { k: "HANDPICKED STAYS.", v: "Chosen for the chapter." },
    { k: "A TRIP LEADER.", v: "Start to finish." },
    { k: "DESIGNED TRANSITIONS.", v: "The moves are scenes too." },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* cast, close, chrome                                                 */
/* ------------------------------------------------------------------ */

export const cast = {
  bridge: ["THE ISLANDS ARE THE SETTING. THE PEOPLE ARE THE PLOT.", "Small group. Every seat cast."] as [string, string],
  composition: {
    title: "SMALL GROUP.",
    body: "We're looking for the ones who'll be first off the longtail, last off the beach, and somehow still make the ferry.",
    disclaimer: "Basically, good vibes only.",
    extra: ["And yes, 10/10s only.", "Not the looks kind. The energy kind."],
  },
} as const;

export const finalCta = {
  headline: ["THE SUN GOES DOWN.", "THE PLOT DOESN'T."] as const,
  sub: "Four chapters, one crew, one full moon. Seats are cast, not sold.",
  primary: { label: "GET INTO THE PLOT", href: "#apply" },
  secondary: { label: "BACK TO THE START", href: "#top" },
} as const;

export const sticky = {
  label: "GET INTO THE PLOT",
  short: "I'M IN",
  href: "#apply",
  meta: "THAILAND · THE AFTER HOURS CLUB",
  line: "20–26 Jan · full moon on the 22nd.",
} as const;

export const credits = {
  label: "PHOTOGRAPHS & FOOTAGE",
  note: "Kalim Beach, Old Phuket Town, the Phi Phi aerial and the Krabi frames were taken at those places. The pool, the lasers and every party frame are mood from elsewhere: not Haad Rin, not the stays we book, and nobody in them is on this trip. Thank you to:",
} as const;

/**
 * Thailand has its own WhatsApp line, separate from the site-wide number in
 * NEXT_PUBLIC_WHATSAPP_NUMBER. Used by the page's tea cup and the PDF dossier
 * (make-thailand-itinerary.js). Digits only, country code included.
 */
export const contactLine = {
  whatsapp: "917065555549",
  prefill: "Hey Plot Twist 👀 tell me about Thailand: The After Hours Club",
} as const;
