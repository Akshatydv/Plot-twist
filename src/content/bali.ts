/**
 * BALI — ONE ISLAND. A THOUSAND PLOT TWISTS. Journey 6's page (/journey/bali).
 *
 * All copy for the "bali" page variant lives here; components read, they never
 * hold words. Prices, dates, inclusions and FAQ answers are edited HERE and
 * nowhere else.
 *
 * ─── THE ONE RULE ───────────────────────────────────────────────────────────
 * CONFIRMED by the brief, and stated flat:
 *   - dates: 20–27 March 2027, 7 nights / 8 days
 *   - the split: Seminyak 3 nights · Gili Trawangan 2 nights · Ubud 2 nights
 *   - the day-by-day plan below (Holi on 22 March; Finns subject to final
 *     scheduling; Nusa Penida subject to sea and safety conditions)
 *   - the price tiers (proposed): first 5 spots ₹49,999, next 5 ₹54,999,
 *     last 6 ₹59,999                                          → `pricing`
 *   - international flights are NOT included
 *
 * NOT CONFIRMED, and never invented:
 *   - property names, timings inside a day, operators
 *   - the final inclusions list                   → `included.confirmed: false`
 *   - live seat availability, deadlines, payment terms, discounts
 *                                                  → `pricing.live`, `pricing.terms`
 *   - FAQ answers with `answer: null` render as "being confirmed"
 * ────────────────────────────────────────────────────────────────────────────
 */

import type { MediaSlot, PhotoCredit } from "@/content/bir";

export type { MediaSlot };

/* ------------------------------------------------------------------ */
/* footage & credits                                                   */
/* ------------------------------------------------------------------ */

/**
 * Every frame is a Pexels clip (free for commercial use, attribution not
 * required; credited anyway), cut for this page by make-bali-web.js.
 *
 * PLACE clips (`place: true`) were filmed at the place the page names:
 * Kelingking, Broken Beach and Nusa Penida's coast, Gili Trawangan, Canggu,
 * Tegallalang-area rice terraces, Sekumpul and Tegenungan waterfalls,
 * Campuhan Ridge. Everything else is MOOD: villas, people, parties, Holi
 * (filmed in India) and the ATV. Nobody in any clip is on this trip, and the
 * page says so in the credits.
 */
const PEXELS = { license: "Pexels License", licenseUrl: "https://www.pexels.com/license/" };
const V = "/videos/bali";
type Clip = PhotoCredit & { place: boolean };
const px = (name: string, id: number, title: string, author: string, place: boolean): Clip => ({
  file: `${V}/${name}.mp4`,
  title,
  author,
  ...PEXELS,
  source: `https://www.pexels.com/video/${id}/`,
  place,
});

export const footage = {
  villaPool: px("villa-pool", 11635385, "An infinity pool under palms at sunset", "Peggy Anke", false),
  canggu: px("canggu", 11915228, "Canggu's coastline and beach clubs from the air", "Jake S", true),
  beachclub: px("beachclub", 39909154, "A Canggu beach club from the air", "Shady Noor", true),
  seminyakBeach: px("seminyak-beach", 36653747, "A Bali beach at sunset from the air", "Tom Fisk", true),
  villaAerial: px("villa-aerial", 8960469, "A Bali villa and pool from above", "Dima Osadchy", false),
  sunset: px("sunset", 36456603, "Sunset over a Bali beach, time-lapse", "TP Motion", true),
  crowd: px("beach-crowd", 39592978, "A busy beach at golden hour", "Sergei Starostin", false),
  kelingking: px("kelingking", 33335639, "Kelingking Beach, Nusa Penida, from the air", "Florian Delée", true),
  kelingkingSunset: px("kelingking-sunset", 29652597, "Kelingking's headland at sunset", "Florian Delée", true),
  kelingkingStairs: px("kelingking-stairs", 15537790, "The cliff path at Kelingking", "Ibrahim Bennett", true),
  brokenBeach: px("broken-beach", 3126576, "Broken Beach's natural arch, Nusa Penida", "Patrik Jaks", true),
  billabong: px("billabong", 31549242, "Turquoise water off Nusa Penida's cliffs", "Camilo Rodriguez", true),
  holi: px("holi", 36423214, "A Holi crowd in colour (India)", "Samar Layek", false),
  holiHands: px("holi-hands", 37315230, "Hands full of Holi colour (India)", "Amit Rohilla", false),
  holiAerial: px("holi-aerial", 31320449, "A Holi celebration from above (India)", "Soumyadeep Das", false),
  fastboat: px("fastboat", 12715328, "Speedboats leaving a wake", "ANjoytrips", false),
  giliAerial: px("gili-aerial", 33628541, "Gili Trawangan's beachfront from the air", "Rohit Chandra Lal", true),
  giliSunset: px("gili-sunset", 33308117, "Gili's beachfront at sunset", "Rohit Chandra Lal", true),
  giliDock: px("gili-dock", 17487723, "The harbour and turquoise water, Gili", "Zane Holmes", true),
  giliCoast: px("gili-coast", 16704821, "Surf on Gili Trawangan's edge", "Ruslan Shpirka", true),
  giliGolden: px("gili-golden", 35595206, "The Gili Islands at golden hour", "Florian Delée", true),
  bike: px("bike", 26838528, "Cycling past palms on a beach", "23 Audiovisual", false),
  bikeBoats: px("bike-boats", 35079253, "A bicycle by the water and the boats", "Rampage Sayan", false),
  swing: px("swing", 11975336, "A beach swing beside the ocean", "Peggy Anke", false),
  giliFriends: px("gili-friends", 39416112, "Friends on a beach frame at sunset", "Dara Visuals", false),
  reef: px("reef", 31141356, "The reef off the Gili Islands", "Sunda Manda", true),
  giliBoats: px("gili-boats", 33270380, "Boats on still water at a Gili sunset", "Rohit Chandra Lal", true),
  jungleVilla: px("jungle-villa", 36947691, "A villa and its pool in the jungle", "Tom Fisk", false),
  riverVilla: px("river-villa", 39633118, "A riverside retreat in the jungle", "Sergei Starostin", false),
  terraces: px("terraces", 34085710, "Bali's rice terraces from the air", "Florian Delée", true),
  terracesTall: px("terraces-tall", 29582795, "Tegallalang's rice terraces from above", "Alex Shmakov", true),
  terracesWalk: px("terraces-walk", 33972060, "Walking the rice terraces", "Florian Delée", true),
  sekumpul: px("sekumpul", 8960504, "Sekumpul Waterfall, Bali", "Dima Osadchy", true),
  tegenungan: px("tegenungan", 39633135, "Tegenungan Waterfall, Bali", "Sergei Starostin", true),
  jungleFalls: px("jungle-falls", 40120156, "Jungle canopy over a Bali waterfall", "Florian Delée", true),
  atv: px("atv", 35685217, "An ATV on a green trail", "Yara B", false),
  atvGroup: px("atv-group", 5963833, "A group lined up on ATVs", "Grisha Grishkoff", false),
  campuhan: px("campuhan", 10907980, "Campuhan Ridge, Ubud, from the air", "Alex Shmakov", true),
  friendsBeach: px("friends-beach", 7566759, "Friends dancing on a beach", "Kampus Production", false),
  friendsToast: px("friends-toast", 7566589, "Friends toasting on a beach", "Kampus Production", false),
  friendsSunset: px("friends-sunset", 31384926, "Friends walking a beach at sunset", "Robert Harutyunyan", false),
  poolJump: px("pool-jump", 7293846, "Friends jumping into a pool", "Kindel Media", false),
  club: px("club", 9003210, "A dance floor at night", "Yan Krukau", false),
  beachNight: px("beach-night", 15833711, "A beach lounge lit up at night", "Denys Gromov", false),
  nightParty: px("night-party", 39400995, "An outdoor party under lights", "Faisal Ibne Kalam", false),
} satisfies Record<string, Clip>;

/** A clip with its poster as the still. */
export const clip = (c: Clip, alt: string, focus = "50% 50%"): MediaSlot => ({
  video: c.file,
  image: c.file.replace(/\.mp4$/, "-poster.jpg"),
  alt,
  focus,
});
/** The poster alone: a frame that never plays. */
export const still = (c: Clip, alt: string, focus = "50% 50%"): MediaSlot => ({
  image: c.file.replace(/\.mp4$/, "-poster.jpg"),
  alt,
  focus,
});

/* ------------------------------------------------------------------ */
/* the trip                                                            */
/* ------------------------------------------------------------------ */

export const trip = {
  name: "BALI",
  tagline: ["ONE ISLAND.", "A THOUSAND PLOT TWISTS."] as const,
  promise: "Seven nights. Six places. One unforgettable story.",
  /**
   * The route as the trip is sold: places VISITED, not where we sleep (the
   * three bases are the chapters). Same order as the itinerary PDF.
   * Uluwatu is not yet on a numbered day of `itinerary.days`: give it one
   * there when the final schedule is set.
   */
  route: ["SEMINYAK", "CANGGU", "ULUWATU", "GILI T", "NUSA PENIDA", "UBUD"] as const,
  /** The first day. Bali is UTC+8. */
  starts: "2027-03-20T00:00:00+08:00",
  dates: { value: "20 — 27 MAR 2027", short: "20—27 MAR", long: "20 March — 27 March 2027" },
  duration: { value: "7 NIGHTS · 8 DAYS", nights: 7, days: 8 },
} as const;

/* ------------------------------------------------------------------ */
/* pricing                                                             */
/* ------------------------------------------------------------------ */

/**
 * PRICE BY BOOKING ORDER. Edit amounts and spot counts here only.
 *
 * `live` is the index of the tier currently being sold, or null. While it is
 * null the page shows all three tiers and "FROM" the first, and makes NO claim
 * about which spots are gone. Set it (0, 1 or 2) only when you know.
 *
 * `spotsLeft` is likewise null until there is a real number to show. Never
 * set it to create urgency.
 *
 * `terms` holds the booking amount / payment schedule once confirmed; while it
 * is null nothing about payments is shown.
 */
export const pricing = {
  label: "THE PRICE",
  headline: ["The earlier you're in,", "the less you pay."] as const,
  tiers: [
    { name: "FIRST 5 SPOTS", spots: 5, amount: 49999 },
    { name: "NEXT 5 SPOTS", spots: 5, amount: 54999 },
    { name: "LAST 6 SPOTS", spots: 6, amount: 59999 },
  ],
  live: null as number | null,
  spotsLeft: null as number | null,
  terms: null as string | null,
  note: "Prices go up in booking order: once a tier's spots are taken, the next price applies.",
  excludesFlights: "International flights are not included.",
  cta: "CLAIM YOUR SPOT",
} as const;

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const fromPrice = () => inr(Math.min(...pricing.tiers.map((t) => t.amount)));
export const totalSpots = () => pricing.tiers.reduce((s, t) => s + t.spots, 0);

/**
 * Where every booking CTA goes. The application form on this page is the
 * booking route on every Plot Twist journey (it is the same component and the
 * same table). Change this one value to point every CTA somewhere else,
 * e.g. a WhatsApp link.
 */
export const reserveHref = "#apply";

/* ------------------------------------------------------------------ */
/* section order                                                       */
/* ------------------------------------------------------------------ */

const ORDER = ["intro", "journey", "itinerary", "gallery", "details", "price", "faq", "cast", "application"] as const;
export function baliIndex(key: (typeof ORDER)[number]): string {
  return String(ORDER.indexOf(key) + 1).padStart(2, "0");
}

/* ------------------------------------------------------------------ */
/* hero                                                                */
/* ------------------------------------------------------------------ */

export const hero = {
  kicker: "PLOT TWIST PRESENTS",
  line: "From beachside chaos to island sunsets and jungle adventures. This is Bali, the Plot Twist way.",
  primary: { label: "EXPLORE THE JOURNEY", href: "#intro" },
  secondary: { label: "RESERVE YOUR SPOT", href: reserveHref },
  scroll: "SCROLL",
  /**
   * The film: two cuts of one 23-second montage (make-bali-web.js) — a villa
   * pool at sunset, the coast, Kelingking, Broken Beach, Holi colour, the fast
   * boat, Gili from the air, a bicycle, a beach swing, rice terraces, a
   * waterfall, an ATV, a toast, Gili at golden hour.
   *
   * TO REPLACE IT, drop new files at these paths (or change them): the page
   * plays `wide` on landscape screens and `tall` on portrait ones, shows the
   * poster first and on its own under reduced motion or if the video fails.
   */
  video: {
    wide: { src: `${V}/hero.mp4`, poster: `${V}/hero-poster.jpg` },
    tall: { src: `${V}/hero-tall.mp4`, poster: `${V}/hero-tall-poster.jpg` },
    alt: "A villa pool at sunset, Bali's coast from the air, the cliffs of Nusa Penida, Holi colour, a fast boat, Gili Trawangan, rice terraces, a waterfall and friends at golden hour",
  },
} as const;

/* ------------------------------------------------------------------ */
/* the introduction                                                    */
/* ------------------------------------------------------------------ */

export const intro = {
  label: "NOT YOUR USUAL BALI TRIP",
  lead: "Some trips are about ticking places off a list. This one is about everything that happens in between.",
  lines: ["The spontaneous plans.", "The people you meet.", "The sunsets you didn't want to leave.", "The nights that turn into stories."] as const,
  body: "Six places across three very different sides of Bali, with just the right mix of adventure, island life and unforgettable nights.",
  scribble: "no itinerary-ticking. promise.",
  facts: [
    { k: "DURATION", v: "7N · 8D" },
    { k: "DATES", v: "20—27 MAR" },
    { k: "PLACES", v: "6 PLACES" },
    { k: "THE CREW", v: "GROUP TRIP" },
  ],
  cta: { label: "SEE THE ROUTE", href: "#journey" },
  frames: [
    clip(footage.friendsSunset, "Friends walking along a beach at sunset", "50% 50%"),
    still(footage.kelingking, "Kelingking's cliff and turquoise water from the air", "50% 50%"),
    still(footage.terraces, "Rice terraces from the air", "50% 50%"),
  ],
} as const;

/* ------------------------------------------------------------------ */
/* the three chapters                                                  */
/* ------------------------------------------------------------------ */

export type ChapterId = "beginning" | "gili" | "ubud";

export type Experience = { k: string; v: string; slot: MediaSlot; note?: string };

export type Chapter = {
  id: ChapterId;
  n: string;
  /** The place, as the route says it. */
  place: string;
  /** The chapter as an experience — what the route panel sets big. */
  headline: string;
  /** The places this chapter visits (from trip.route). */
  places: readonly string[];
  title: readonly string[];
  nights: number;
  when: string;
  mood: string;
  /** Accent on dark grounds. */
  tone: string;
  story: string;
  experiences: readonly Experience[];
  /** How the group gets to the next chapter. */
  next: { to: string; how: string } | null;
  opener: MediaSlot;
  frames: readonly MediaSlot[];
};

export const chapters: readonly Chapter[] = [
  {
    id: "beginning",
    n: "01",
    place: "SEMINYAK",
    headline: "BEACH CLUBS, CLIFFS & COLOUR",
    places: ["SEMINYAK", "CANGGU", "ULUWATU", "NUSA PENIDA"],
    title: ["THE BALI", "BEGINNING"],
    nights: 3,
    when: "20 — 23 MAR",
    mood: "Beach clubs, villa life, Holi and late nights",
    tone: "#FF4F87",
    story: "We start in the heart of Bali's energy. A villa, a group of new faces, beach clubs, late nights and the kind of days that never go exactly as planned.",
    experiences: [
      { k: "THE VILLA", v: "Arrive, drop the bags, meet the group at the Seminyak villa", slot: clip(footage.villaPool, "An infinity pool under palms at sunset", "50% 60%") },
      { k: "SEMINYAK", v: "The streets, the beach and the first sunset, together", slot: clip(footage.seminyakBeach, "A Bali beach at sunset from the air, umbrellas along the sand", "50% 50%") },
      { k: "NUSA PENIDA", v: "Kelingking, Broken Beach and Angel's Billabong by fast boat", slot: clip(footage.kelingking, "Kelingking Beach's headland and turquoise water from the air", "50% 50%"), note: "subject to sea and safety conditions" },
      { k: "HOLI · 22 MARCH", v: "Colours, music and the whole group, Bali edition", slot: clip(footage.holi, "A crowd covered in Holi colour", "50% 40%") },
      { k: "CANGGU & FINNS", v: "Canggu's coast and the Finns Beach Club experience", slot: clip(footage.canggu, "Canggu's coastline and beach clubs from the air", "50% 50%"), note: "subject to final scheduling" },
      { k: "BALI NIGHTS", v: "Dinner, then wherever the night goes", slot: clip(footage.club, "A dance floor at night", "50% 50%") },
    ],
    next: { to: "GILI TRAWANGAN", how: "Fast boat from Padang Bai" },
    opener: clip(footage.villaPool, "An infinity pool under palms at sunset", "50% 60%"),
    frames: [
      clip(footage.brokenBeach, "Broken Beach's natural rock arch over turquoise water", "50% 50%"),
      clip(footage.poolJump, "Friends jumping into a pool together", "50% 50%"),
      clip(footage.beachclub, "A Canggu beach club from the air", "50% 50%"),
    ],
  },
  {
    id: "gili",
    n: "02",
    place: "GILI TRAWANGAN",
    headline: "BICYCLES & BLUE WATER",
    places: ["GILI T"],
    title: ["LOST IN", "GILI"],
    nights: 2,
    when: "23 — 25 MAR",
    mood: "Turquoise water, bicycles and island sunsets",
    tone: "#2EC4C4",
    story: "Then we leave the mainland behind. No traffic, no rush, just turquoise water, bicycles, beachside afternoons and sunsets that make you forget what day it is.",
    experiences: [
      { k: "THE CROSSING", v: "Fast boat from Padang Bai to Gili Trawangan", slot: clip(footage.fastboat, "Speedboats leaving a white wake on blue water", "50% 50%") },
      { k: "THE ISLAND", v: "Check in and explore. There are no cars here", slot: clip(footage.giliAerial, "Gili Trawangan's beachfront and boats from the air", "50% 50%") },
      { k: "BY BICYCLE", v: "Around the island on two wheels: beaches, cafés, detours", slot: clip(footage.bike, "Cycling past palms on a white beach", "50% 50%") },
      { k: "THE BEACH", v: "Long, slow beachside afternoons", slot: clip(footage.swing, "A swing on the sand beside the ocean", "50% 60%") },
      { k: "SUNSET", v: "The sky does its thing. Nobody checks the time", slot: clip(footage.giliSunset, "Gili's beachfront at sunset from the air", "50% 50%") },
      { k: "GILI NIGHTS", v: "The island's beach bars after dark", slot: clip(footage.beachNight, "A beach lounge lit with string lights at night", "50% 50%") },
    ],
    next: { to: "UBUD", how: "Fast boat back to Bali, then the road inland" },
    opener: clip(footage.giliDock, "Gili Trawangan's harbour and turquoise water", "50% 50%"),
    frames: [
      clip(footage.reef, "The reef off the Gili Islands, fish over coral", "50% 50%"),
      clip(footage.giliFriends, "Friends silhouetted on a beach frame at sunset", "50% 50%"),
      clip(footage.giliGolden, "The Gili Islands at golden hour from the air", "50% 50%"),
    ],
  },
  {
    id: "ubud",
    n: "03",
    place: "UBUD",
    headline: "JUNGLE, MUD & WATERFALLS",
    places: ["UBUD"],
    title: ["THE UBUD", "RESET"],
    nights: 2,
    when: "25 — 27 MAR",
    mood: "Jungle villas, ATVs, waterfalls and rice terraces",
    tone: "#B9E27A",
    story: "After the island days and late nights, we head into Bali's greener side. Jungle villas, wild adventures, waterfalls and a final chapter worth remembering.",
    experiences: [
      { k: "INTO THE JUNGLE", v: "Back to Bali and inland to Ubud", slot: clip(footage.campuhan, "Campuhan Ridge from the air, green on both sides", "50% 50%") },
      { k: "THE UBUD VILLA", v: "Check in to the villa, in the green", slot: clip(footage.jungleVilla, "A villa and its pool surrounded by jungle", "50% 50%") },
      { k: "ATV", v: "Mud, trails and a lot of shouting", slot: clip(footage.atv, "An ATV on a green jungle trail", "50% 50%") },
      { k: "THE WATERFALL", v: "Into the spray", slot: clip(footage.tegenungan, "Tegenungan Waterfall with people in the pool below", "50% 50%") },
      { k: "TEGALLALANG", v: "The rice terrace area, in layers of green", slot: clip(footage.terracesWalk, "Rice terraces with a footpath through the palms", "50% 50%") },
      { k: "THE FINAL EVENING", v: "One last night together", slot: clip(footage.friendsToast, "Friends toasting on a beach", "50% 50%") },
    ],
    next: null,
    opener: clip(footage.terraces, "Bali's rice terraces from the air", "50% 50%"),
    frames: [
      clip(footage.sekumpul, "Sekumpul Waterfall falling through the jungle", "50% 50%"),
      clip(footage.terracesTall, "Tegallalang's rice terraces seen straight down", "50% 50%"),
      clip(footage.riverVilla, "A riverside retreat in the jungle", "50% 50%"),
    ],
  },
];

/* ------------------------------------------------------------------ */
/* the itinerary                                                       */
/* ------------------------------------------------------------------ */

export type ItineraryDay = {
  day: string;
  date: string;
  chapter: ChapterId;
  title: string;
  where: string;
  body: string;
  /** Conditions stated by the brief, shown beside the day. */
  caveat?: string;
  slot: MediaSlot;
};

export const itinerary = {
  label: "DAY BY DAY",
  title: ["EIGHT DAYS.", "SIX PLACES."] as const,
  sub: "Tap a day to open it. Timings inside each day are shared closer to departure.",
  days: [
    {
      day: "01", date: "20 MAR", chapter: "beginning", title: "THE PLOT BEGINS", where: "SEMINYAK",
      body: "Arrive in Bali, transfer to the Seminyak villa, settle in, explore the neighbourhood and meet the group.",
      slot: still(footage.villaPool, "An infinity pool under palms at sunset", "50% 60%"),
    },
    {
      day: "02", date: "21 MAR", chapter: "beginning", title: "THE ISLAND POSTCARD", where: "NUSA PENIDA",
      body: "Head to Sanur Harbour, take a fast boat to Nusa Penida and explore the iconic Kelingking Beach viewpoint, Broken Beach and Angel's Billabong. Return to Seminyak.",
      caveat: "Subject to sea and safety conditions",
      slot: still(footage.kelingking, "Kelingking Beach from the air", "50% 50%"),
    },
    {
      day: "03", date: "22 MAR", chapter: "beginning", title: "HOLI, BALI EDITION", where: "SEMINYAK · CANGGU",
      body: "Celebrate Holi with the group, enjoy the festive atmosphere and explore the Seminyak and Canggu party scene, including the Finns Beach Club experience.",
      caveat: "Finns subject to final scheduling",
      slot: still(footage.holi, "A crowd covered in Holi colour", "50% 40%"),
    },
    {
      day: "04", date: "23 MAR", chapter: "gili", title: "HELLO, GILI", where: "PADANG BAI → GILI T",
      body: "Transfer to Padang Bai Harbour, take the fast boat to Gili Trawangan, check in, explore the island and enjoy the sunset and nightlife.",
      slot: still(footage.giliAerial, "Gili Trawangan's beachfront from the air", "50% 50%"),
    },
    {
      day: "05", date: "24 MAR", chapter: "gili", title: "THE GILI STATE OF MIND", where: "GILI TRAWANGAN",
      body: "Explore Gili Trawangan by bicycle, discover beaches and cafés, enjoy the island atmosphere, watch the sunset and experience the nightlife.",
      slot: still(footage.bike, "Cycling past palms on a beach", "50% 50%"),
    },
    {
      day: "06", date: "25 MAR", chapter: "ubud", title: "FROM ISLAND TO JUNGLE", where: "GILI T → UBUD",
      body: "Take the fast boat back to Bali, transfer to Ubud, check into the villa and enjoy a relaxed evening.",
      slot: still(footage.jungleVilla, "A villa and pool in the jungle", "50% 50%"),
    },
    {
      day: "07", date: "26 MAR", chapter: "ubud", title: "THE WILD SIDE OF BALI", where: "UBUD",
      body: "Enjoy an ATV adventure, explore a waterfall and visit the Tegallalang rice terrace area before returning to the villa.",
      slot: still(footage.terraces, "Rice terraces from the air", "50% 50%"),
    },
    {
      day: "08", date: "27 MAR", chapter: "ubud", title: "UNTIL THE NEXT PLOT TWIST", where: "UBUD → AIRPORT",
      body: "Check out and transfer to Bali airport according to flight timings.",
      slot: still(footage.giliGolden, "Islands at golden hour", "50% 50%"),
    },
  ] as const satisfies readonly ItineraryDay[],
};

/* ------------------------------------------------------------------ */
/* the gallery                                                         */
/* ------------------------------------------------------------------ */

/**
 * The gallery's frames, in order. `size` picks the tile shape (see
 * Gallery.tsx); `tag` is the small label. Place frames say where; mood frames
 * say what, and never claim a place.
 */
export const gallery = {
  label: "THE MOOD BOARD",
  title: ["A LITTLE PREVIEW", "OF WHAT'S COMING."] as const,
  frames: [
    { slot: clip(footage.kelingkingSunset, "Kelingking's headland at sunset"), tag: "NUSA PENIDA", size: "wide" },
    { slot: clip(footage.holiHands, "Hands full of Holi colour"), tag: "HOLI", size: "tall" },
    { slot: clip(footage.villaAerial, "A villa and its pool from above"), tag: "VILLA LIFE", size: "square" },
    { slot: clip(footage.giliCoast, "Surf on the edge of Gili Trawangan from the air"), tag: "GILI T", size: "square" },
    { slot: clip(footage.friendsBeach, "Friends dancing on a beach"), tag: "THE CREW", size: "tall" },
    { slot: clip(footage.sunset, "Sunset over a Bali beach"), tag: "SEMINYAK", size: "wide" },
    { slot: clip(footage.atvGroup, "A group lined up on ATVs"), tag: "ATV", size: "square" },
    { slot: clip(footage.jungleFalls, "Jungle canopy over a waterfall from the air"), tag: "UBUD", size: "square" },
    { slot: clip(footage.nightParty, "An outdoor party under lights"), tag: "AFTER DARK", size: "wide" },
    { slot: clip(footage.billabong, "Turquoise water off Nusa Penida's cliffs"), tag: "NUSA PENIDA", size: "tall" },
    { slot: clip(footage.giliBoats, "Boats on still water at a Gili sunset"), tag: "GILI SUNSET", size: "square" },
    { slot: clip(footage.bikeBoats, "A bicycle by the water"), tag: "ON TWO WHEELS", size: "square" },
  ],
  note: "Place frames were filmed in Bali, Nusa Penida and the Gilis. People, villas, Holi and party frames are mood, not this trip.",
} as const;

/* ------------------------------------------------------------------ */
/* the details                                                         */
/* ------------------------------------------------------------------ */

export const details = {
  label: "THE DETAILS",
  headline: "Everything you need to know, in one place.",
  facts: [
    { k: "DURATION", v: "7 nights / 8 days" },
    { k: "DATES", v: "20 — 27 March 2027" },
    { k: "SEMINYAK", v: "3 nights" },
    { k: "GILI TRAWANGAN", v: "2 nights" },
    { k: "UBUD", v: "2 nights" },
    { k: "FORMAT", v: "Group travel experience" },
  ],
} as const;

/**
 * INCLUDED / NOT INCLUDED — editable. `confirmed: false` shows the pending
 * line under the lists. `items` describes what the ITINERARY above is built
 * around; keep it to that until the final list is signed off.
 */
export const included = {
  label: "WHAT THE TRIP IS BUILT AROUND",
  confirmed: false,
  pending: "The final inclusions list is being confirmed. You get it in writing before you pay anything.",
  items: [
    { k: "STAYS", v: "Seminyak villa (3 nights), Gili Trawangan (2 nights), Ubud villa (2 nights)" },
    { k: "THE CROSSINGS", v: "Fast boats Padang Bai → Gili Trawangan and back to Bali" },
    { k: "NUSA PENIDA", v: "The fast boat day trip: Kelingking, Broken Beach, Angel's Billabong" },
    { k: "THE EXPERIENCES", v: "Holi on 22 March, Canggu and Finns, the ATV, the waterfall, Tegallalang" },
    { k: "THE GROUP", v: "The whole week together, start to finish" },
  ],
  excluded: ["International flights to and from Bali"],
  excludedPending: "Anything not listed here is being confirmed with the final inclusions.",
} as const;

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

/** `answer: null` renders as "being confirmed" with the WhatsApp line. Fill it in to publish it. */
export const faq = {
  label: "QUESTIONS",
  title: "Before you ask.",
  pending: "We're confirming this one. Message us on WhatsApp and we'll tell you as soon as it's set.",
  items: [
    { q: "What dates is the trip?", answer: "20 to 27 March 2027: 7 nights and 8 days. Day 1 is arrival in Bali; day 8 is check-out and the transfer to the airport, timed to your flight." },
    { q: "What is included?", answer: "The trip is built around the stays in Seminyak, Gili Trawangan and Ubud, the fast boats, the Nusa Penida day, Holi, Canggu and Finns, the ATV, the waterfall and Tegallalang. The final inclusions list is being confirmed, and you get it in writing before you pay anything." },
    { q: "Are flights included?", answer: "No. International flights to and from Bali are not included." },
    { q: "Where will we stay?", answer: "Three nights at a villa in Seminyak, two nights on Gili Trawangan and two nights at a villa in Ubud. Property names are shared closer to the trip." },
    { q: "How many people will be on the trip?", answer: "16 spots are open across the three price tiers (5, 5 and 6)." },
    { q: "Do I need to know how to swim?", answer: null },
    { q: "How do we travel between Bali and Gili?", answer: "By fast boat: out from Padang Bai Harbour to Gili Trawangan on 23 March, and back to Bali on 25 March before the transfer to Ubud. Sea crossings always depend on the conditions on the day." },
    { q: "Can I join solo?", answer: "Yes. It's a group trip: most people come on their own and leave with a whole crew." },
    { q: "What should I pack?", answer: "Swimwear, light clothes, comfortable shoes for Nusa Penida's cliff paths and the ATV, clothes you don't mind ruining at Holi, sunscreen and something for the nights out. Bring your passport." },
  ] as { q: string; answer: string | null }[],
} as const;

/* ------------------------------------------------------------------ */
/* cast, close, chrome                                                 */
/* ------------------------------------------------------------------ */

export const cast = {
  bridge: ["BALI IS THE SETTING. THE PEOPLE ARE THE PLOT.", "Small group. Every seat cast."] as [string, string],
  composition: {
    title: "SMALL GROUP.",
    body: "We're looking for the ones who'll say yes to the 6am boat, the Holi colour and the last round, and still make the ATV.",
    disclaimer: "Basically, good vibes only.",
    extra: ["And yes, 10/10s only.", "Not the looks kind. The energy kind."],
  },
} as const;

export const finalCta = {
  headline: ["THE BEST STORIES", "DON'T HAPPEN AT HOME."] as const,
  sub: "Your next plot twist starts in Bali.",
  primary: { label: "MAKE THIS YOUR NEXT STORY", href: reserveHref },
  secondary: { label: "BACK TO THE START", href: "#top" },
  slot: clip(footage.kelingkingSunset, "Kelingking's headland at sunset", "50% 50%"),
} as const;

export const sticky = {
  label: "RESERVE YOUR SPOT",
  short: "RESERVE",
  href: reserveHref,
  meta: "BALI · 20—27 MAR 2027",
} as const;

export const credits = {
  label: "FOOTAGE",
  note: "Every clip on this page is from Pexels. Kelingking, Broken Beach, the Gili and Ubud landscapes, Canggu and the waterfalls were filmed at those places. People, villas, parties, the ATV and Holi (filmed in India) are mood: not this trip, not the stays we book, and nobody in them is travelling with us. Thank you to:",
} as const;

/** The tea cup's opening line on this page (it uses the site-wide WhatsApp number). */
export const contactPrefill = "Hey Plot Twist 🌴 tell me about Bali (20–27 March 2027)";
