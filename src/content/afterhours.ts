/**
 * THAILAND — SONGKRAN EDITION. Journey 5's page (/journey/thailand).
 *
 * This page used to be "The After Hours Club" (20–26 Jan 2027, the Full Moon
 * Party). It is now the Songkran trip; the January version is in git history.
 * All copy for the "afterhours" page variant lives here; components read, they
 * never hold words. (The variant and folder keep their old name so nothing
 * that routes to them has to change.)
 *
 * ─── THE ONE RULE ───────────────────────────────────────────────────────────
 * CONFIRMED by the owner, and stated flat:
 *   - dates: 9–16 April 2027
 *   - the route: 9th Krabi · 10th Krabi and the Phi Phi tour · 11th–12th Koh
 *     Samui · 13th–15th Songkran in Phuket · 16th home
 *   - price (set 20 Dec 2026): ₹49,999 for the first 5 spots till 25 Dec 2026,
 *     ₹54,999 from 26 Dec 2026 to 1 Jan 2027, ₹59,999 from 2 Jan 2027 → `priceTiers`
 *   - the old "first 10 get ₹5,000 off" offer is withdrawn (20 Dec 2026)
 *
 * NOT CONFIRMED, and never invented:
 *   - the seat count, the booking amount, cancellation terms
 *   - which beat lands at which hour inside a day (labelled as such)
 *   - the final inclusions list           → `included.confirmed: false`
 *   - anything about Songkran beyond what it is: no ticket, venue or
 *     operator is claimed. Songkran is a public festival.
 * ────────────────────────────────────────────────────────────────────────────
 */

import type { MediaSlot, PhotoCredit } from "@/content/bir";

export type { MediaSlot };

/* ------------------------------------------------------------------ */
/* credits                                                             */
/* ------------------------------------------------------------------ */

/**
 * PLACE frames (the Phi Phi aerial, the Krabi sea stack and longtail, Kalim
 * Beach and Old Town in Phuket, the Railay and Samui aerials) were recorded at
 * those places — see public/photos/home/PHOTOS.md and
 * public/photos/thailand/days/PHOTOS.md.
 *
 * MOMENT frames (every water fight, pool and party clip) are mood, not
 * Phuket's Songkran or a stay we book, and the Songkran chapter says so.
 */
const UNSPLASH = { license: "Unsplash License", licenseUrl: "https://unsplash.com/license" };
const PEXELS = { license: "Pexels License", licenseUrl: "https://www.pexels.com/license/" };
const MIXKIT = { license: "Mixkit Free License", licenseUrl: "https://mixkit.co/license/#videoFree" };
const pexels = (id: number) => `https://www.pexels.com/video/${id}/`;

export const photos = {
  kalim: { file: "/photos/home/thailand-kalim.jpg", title: "Kalim Beach, Phuket", author: "Ivan Ragozin", ...UNSPLASH, source: "https://unsplash.com/photos/QqD5zsQL16U" },
  oldtown: { file: "/photos/home/thailand-oldtown.jpg", title: "Old Phuket Town at night", author: "Vaskar Sam", ...UNSPLASH, source: "https://unsplash.com/photos/JKbVkKzI0TM" },
  krabiSunset: { file: "/photos/home/thailand-krabi.jpg", title: "Longtail at sunset, Krabi", author: "Andreas M", ...UNSPLASH, source: "https://unsplash.com/photos/YbnJy7-nqpc" },
  krabiStack: { file: "/photos/thailand/days/day-01.jpg", title: "Limestone sea stack off a Krabi beach", author: "Atlantic Ambience", ...PEXELS, source: "https://www.pexels.com/photo/1006340/" },
  phiphiAerial: { file: "/photos/thailand/days/day-02.jpg", title: "Aerial over the Phi Phi islands", author: "Dan Voican", ...PEXELS, source: "https://www.pexels.com/photo/14531486/" },
  longtail: { file: "/photos/thailand/water.jpg", title: "Longtail boat beneath a limestone cliff", author: "Ali Kazal", ...PEXELS, source: "https://www.pexels.com/photo/31029487/" },
} satisfies Record<string, PhotoCredit>;

/**
 * Clips. /videos/thailand/chaos/ is the older Pexels set; /videos/thailand/songkran/
 * was cut for this page by make-songkran-web.js from Pexels and Mixkit clips
 * (both free for commercial use, no attribution required; credited anyway).
 */
const SK = "/videos/thailand/songkran";
export const footage = {
  krabi: { file: "/videos/thailand/chaos/krabi.mp4", title: "Aerial over the Railay peninsula, Krabi", author: "Pexels contributor", ...PEXELS, source: "https://www.pexels.com/videos/" },
  water: { file: "/videos/thailand/chaos/water.mp4", title: "Longtail between limestone cliffs", author: "Pexels contributor", ...PEXELS, source: "https://www.pexels.com/videos/" },
  aerial: { file: "/videos/thailand/chaos/aerial.mp4", title: "Aerial drift over a tropical coastline", author: "Pexels contributor", ...PEXELS, source: "https://www.pexels.com/videos/" },
  phiphi: { file: `${SK}/phiphi.mp4`, title: "Speedboat past the Phi Phi cliffs", author: "Pexels contributor", ...PEXELS, source: pexels(34365161) },
  samui: { file: `${SK}/samui.mp4`, title: "Aerial over Koh Samui's water", author: "Pexels contributor", ...PEXELS, source: pexels(35175371) },
  samuiBeach: { file: `${SK}/samui-beach.mp4`, title: "Aerial over a tropical beach", author: "Pexels contributor", ...PEXELS, source: pexels(35175381) },
  boat: { file: `${SK}/boat.mp4`, title: "A boat party from the air", author: "Pexels contributor", ...PEXELS, source: pexels(28826769) },
  jetski: { file: `${SK}/jetski.mp4`, title: "A jet ski carving circles", author: "Pexels contributor", ...PEXELS, source: pexels(32349464) },
  poolparty: { file: `${SK}/poolparty.mp4`, title: "Friends dancing by a pool", author: "Pexels contributor", ...PEXELS, source: pexels(7293682) },
  fight: { file: `${SK}/fight.mp4`, title: "A street water fight from the air", author: "Pexels contributor", ...PEXELS, source: pexels(34641682) },
  street: { file: `${SK}/street.mp4`, title: "A crowd water fight from above", author: "Pexels contributor", ...PEXELS, source: pexels(34641681) },
  pickup: { file: `${SK}/pickup.mp4`, title: "A pickup loaded with water and friends", author: "Pexels contributor", ...PEXELS, source: pexels(10996037) },
  party: { file: `${SK}/party.mp4`, title: "Confetti over a night crowd", author: "Pexels contributor", ...PEXELS, source: pexels(34636825) },
  splash: { file: `${SK}/splash.mp4`, title: "Friends splashing in a pool", author: "Mixkit", ...MIXKIT, source: "https://mixkit.co/free-stock-video/" },
  pool: { file: `${SK}/pool.mp4`, title: "A water gun ambush in a pool", author: "Mixkit", ...MIXKIT, source: "https://mixkit.co/free-stock-video/" },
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

export const trip = {
  name: "THAILAND",
  campaign: "SONGKRAN EDITION",
  route: ["KRABI", "PHI PHI", "KOH SAMUI", "PHUKET"] as const,
  /** The first day, for the hero's countdown. Thailand is UTC+7. */
  starts: "2027-04-09T00:00:00+07:00",
  dates: { confirmed: true, value: "9 — 16 APR", long: "9 APR 2027 — 16 APR 2027", pending: "" },
  duration: { confirmed: true, value: "8 DAYS · 7 NIGHTS", pending: "" },
  price: { confirmed: true, value: "FROM ₹49,999", pending: "" },
} as const;

/**
 * The price goes up on two dates. `until` is the last moment of each tier,
 * India time. The page shows the tier that is live for the visitor.
 */
export const priceTiers = [
  { amount: "₹49,999", when: "FIRST 5 SPOTS · TILL 25 DEC", short: "FIRST 5 SPOTS", note: "Early bird", until: "2026-12-25T23:59:59+05:30" },
  { amount: "₹54,999", when: "26 DEC — 1 JAN 2027", short: "TILL 1 JAN", note: "Regular", until: "2027-01-01T23:59:59+05:30" },
  { amount: "₹59,999", when: "FROM 2 JAN 2027", short: "FROM 2 JAN", note: "Last call", until: "" },
] as const;

/** The tier that is live at `now` (the last one once the others have passed). */
export function liveTier(now: number = Date.now()): number {
  const i = priceTiers.findIndex((t) => t.until && now <= Date.parse(t.until));
  return i === -1 ? priceTiers.length - 1 : i;
}

/**
 * Pre-registration happens on WhatsApp: every PRE-REGISTER button opens the
 * Thailand line with this message filled in.
 */
export const preRegisterHref = `https://wa.me/917065555549?text=${encodeURIComponent("Hey Plot Twist 💦 I want to pre-register for Thailand: Songkran Edition (9–16 April). Please send me the details and today's price.")}`;

/** The launch price: the first 5 spots at ₹49,999 till 25 Dec. Shown in the hero, on the ribbon and the final frame. */
export const offer = {
  short: "₹49,999",
  line: "₹49,999 for the first 5 spots, till 25 December. Then ₹54,999 till 1 January, and ₹59,999 from 2 January.",
  ribbon: ["FIRST 5 SPOTS", "₹49,999 TILL 25 DEC", "9 — 16 APRIL 2027", "SONGKRAN IN PHUKET", "₹54,999 TILL 1 JAN", "₹59,999 FROM 2 JAN"],
  cta: "PRE-REGISTER",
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
  kicker: "PLOT TWIST PRESENTS · THE WORLD'S BIGGEST WATER FIGHT",
  country: "THAILAND",
  title: ["SONGKRAN", "EDITION"] as const,
  line: "Krabi, Phi Phi and Koh Samui first. Then three days of Songkran in Phuket, where the whole island is one water fight.",
  cta: { label: "PRE-REGISTER", href: preRegisterHref },
  secondary: { label: "THE 8 DAYS", href: "#week" },
  countdown: "THE WATER FIGHT STARTS IN",
  /**
   * Two cuts of one film, 16:9 and 9:16: a water gun, a balloon, Railay, the
   * Krabi cliffs, Phi Phi by speedboat, Samui from the air, a pool party, the
   * street fight, a pickup, the splash, the night. Recipe: make-songkran-web.js.
   */
  video: {
    wide: { src: `${SK}/hero.mp4`, poster: `${SK}/hero-poster.jpg` },
    tall: { src: `${SK}/hero-tall.mp4`, poster: `${SK}/hero-tall-poster.jpg` },
    alt: "Water guns in a pool, a water balloon bursting, limestone cliffs in Krabi, a speedboat at Phi Phi, Koh Samui from the air, a street water fight, then confetti at night",
  },
} as const;

/* ------------------------------------------------------------------ */
/* the premise                                                         */
/* ------------------------------------------------------------------ */

export const premise = {
  label: "THE PREMISE",
  lines: ["Every April,", "a whole country", "picks up", "a water gun."] as const,
  body: "Songkran is Thai New Year, and for three days nobody stays dry: strangers, shopkeepers, the uncle on the scooter. We get there the long way round, through the cliffs of Krabi, the water of Phi Phi and the beaches of Koh Samui, and land in Phuket just as the fight begins.",
  scribble: "bring clothes you don't love.",
} as const;

/* ------------------------------------------------------------------ */
/* the four chapters                                                   */
/* ------------------------------------------------------------------ */

export type ChapterId = "krabi" | "phiphi" | "samui" | "songkran";

export type Chapter = {
  id: ChapterId;
  n: string;
  name: string;
  place: string;
  /** The chapter's dates, as the slate says them. */
  when: string;
  /** Kept as `light` for the components: the chapter's state of water. */
  light: string;
  mood: string;
  /** Accent on dark grounds. Brand pink and white only. */
  tone: string;
  /** The same chapter's mark on a light ground. */
  mark: string;
  title: readonly string[];
  bridge: string;
  line: string;
  experiences: readonly { k: string; v: string }[];
  next: { to: string; how: string } | null;
  opener: MediaSlot;
  frames: readonly MediaSlot[];
};

export const chapters: readonly Chapter[] = [
  {
    id: "krabi",
    n: "01",
    name: "KRABI",
    place: "RAILAY & AO NANG",
    when: "9 — 10 APR",
    light: "FIRST DROP",
    mood: "Green, vertical, warm water",
    tone: "#FFFFFF",
    mark: "#2B0F1C",
    title: ["KRABI"],
    bridge: "It starts with one drop.",
    line: "Limestone straight out of the sea, longtails on the sand, and the first swim before you've unpacked. The calm before the water fight.",
    experiences: [
      { k: "ARRIVAL", v: "Land, check in, straight into the sea" },
      { k: "RAILAY", v: "Cliffs on both sides, reached by longtail" },
      { k: "AO NANG SUNSET", v: "The first golden hour, together" },
      { k: "THE WELCOME NIGHT", v: "One long table, everyone meets properly" },
    ],
    next: { to: "PHI PHI", how: "By boat, the next morning" },
    opener: clip(footage.krabi, "An aerial over the Railay peninsula: limestone towers, a white beach and clear water", "50% 50%"),
    frames: [
      still(photos.krabiSunset, "A longtail boat on the sand at sunset, the sun low over the sea", "50% 55%"),
      still(photos.krabiStack, "A limestone sea stack off a Krabi beach, one longtail moored in green water", "40% 50%"),
    ],
  },
  {
    id: "phiphi",
    n: "02",
    name: "PHI PHI",
    place: "KOH PHI PHI · DAY TOUR",
    when: "10 APR",
    light: "CLEAR WATER",
    mood: "Turquoise, cinematic, surreal",
    tone: "#FFB3CC",
    mark: "#FF4F87",
    title: ["PHI", "PHI"],
    bridge: "Now go under.",
    line: "Water so clear you can see the bottom from the boat. A day out between the cliffs, in and out of the sea.",
    experiences: [
      { k: "MAYA BAY", v: "The bay everyone has seen, seen properly" },
      { k: "PILEH LAGOON", v: "Emerald water inside a ring of cliffs" },
      { k: "SNORKELLING", v: "Over the reef, fish at arm's length" },
      { k: "ISLAND-HOPPING", v: "Coves, beaches and the stops without names" },
    ],
    next: { to: "KOH SAMUI", how: "Across to the Gulf: road, then ferry" },
    opener: still(photos.phiphiAerial, "The Phi Phi islands from the air: cliffs, dense green and turquoise water dotted with boats", "50% 58%"),
    frames: [
      clip(footage.phiphi, "A speedboat racing past the Phi Phi cliffs, spray in the air", "50% 50%"),
      clip(footage.water, "A longtail boat crossing turquoise water between limestone cliffs", "50% 50%"),
      still(photos.longtail, "A wooden longtail moored in clear water beneath a limestone cliff", "50% 50%"),
    ],
  },
  {
    id: "samui",
    n: "03",
    name: "KOH SAMUI",
    place: "THE GULF OF THAILAND",
    when: "11 — 12 APR",
    light: "WARM-UP",
    mood: "Palms, pools, the other sea",
    tone: "#FF4F87",
    mark: "#FF4F87",
    title: ["KOH", "SAMUI"],
    bridge: "Then the other sea.",
    line: "Palm-lined beaches, pool days and the first proper nights out. Two days to warm up, because what comes next takes everything you've got.",
    experiences: [
      { k: "CHAWENG BEACH", v: "First look at the Gulf at golden hour" },
      { k: "POOL DAYS", v: "Music, sun, nobody checking the time" },
      { k: "FISHERMAN'S VILLAGE", v: "Bophut's old wooden waterfront" },
      { k: "SAMUI NIGHTS", v: "Soi Green Mango, then wherever the crew goes" },
    ],
    next: { to: "PHUKET", how: "Back across to the Andaman, the morning Songkran begins" },
    opener: clip(footage.samui, "Koh Samui from the air: turquoise water, a white beach and palms", "50% 50%"),
    frames: [
      clip(footage.poolparty, "Friends dancing by a pool with water guns", "50% 40%"),
      clip(footage.samuiBeach, "A tropical beach from the air, boats on clear water", "50% 50%"),
    ],
  },
  {
    id: "songkran",
    n: "04",
    name: "SONGKRAN",
    place: "PHUKET · 13 — 15 APRIL",
    when: "13 — 15 APR",
    light: "FULL SOAK",
    mood: "Loud, wet, unforgettable",
    tone: "#FF2E8A",
    mark: "#FF2E8A",
    title: ["SONG", "KRAN"],
    bridge: "Then the whole island picks up a water gun.",
    line: "Three days of Thai New Year in Phuket. Water guns, buckets, hoses, pickups loaded with water tanks, and a whole island that has agreed nobody stays dry.",
    experiences: [
      { k: "THE WATER FIGHT", v: "Three days of it. Everyone's in. Everyone." },
      { k: "PATONG & BANGLA ROAD", v: "The island's loudest street, soaked" },
      { k: "PICKUP AMBUSHES", v: "Water tanks on wheels, no warning" },
      { k: "DIN SOR PONG", v: "The cool white paste, wiped on with a blessing" },
      { k: "SONGKRAN NIGHTS", v: "Dry off, dress up, go again" },
    ],
    next: null,
    opener: clip(footage.fight, "A street water fight from the air, a hose arcing over the crowd", "50% 50%"),
    frames: [
      clip(footage.pickup, "Friends in the back of a pickup on a sunny Thai street", "50% 50%"),
      clip(footage.splash, "Friends splashing each other in a pool", "50% 50%"),
      clip(footage.party, "Confetti falling over a crowd at night", "50% 40%"),
    ],
  },
];

/** Said on screen in the finale, because the pictures are mood. */
export const songkranNote =
  "Songkran is a public festival, not ours: the water fights happen on Phuket's streets and beaches, and everyone is welcome. The water fight and party clips on this page are mood from elsewhere, not Phuket, and nobody in them is on this trip.";

/** What to bring. Fun, but true. */
export const packList = {
  title: "THE SONGKRAN PACK LIST",
  items: ["A waterproof phone pouch", "A water gun (the big one)", "Clothes you don't love", "Sunscreen. So much sunscreen", "Your most chaotic friend"],
  crossed: "Dry clothes (pointless)",
} as const;

/* ------------------------------------------------------------------ */
/* the route                                                           */
/* ------------------------------------------------------------------ */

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

export type DayGround = "krabi" | "phiphi" | "samui" | "songkran" | "phuket";

export type ItineraryDay = {
  day: string;
  date: string;
  ground: DayGround;
  tag: string;
  title: string;
  where: string;
  short: string;
  beats: readonly { when: "MORNING" | "DAY" | "GOLDEN HOUR" | "AFTER DARK" | "LATE"; what: string }[];
  chips?: readonly string[];
  stay: string;
  move?: { how: string; mode: "ferry" | "boat" | "road" | "flight" };
  peak?: boolean;
  slot: MediaSlot;
  scribble: string;
};

export const itinerary = {
  kicker: "THE ITINERARY · DAY BY DAY",
  title: ["EIGHT DAYS.", "ONE WATER FIGHT."],
  sub: "Two seas, four stops, three days of Songkran. Scroll the deck.",
  stats: [
    { n: "08", k: "DAYS" },
    { n: "04", k: "STOPS" },
    { n: "02", k: "SEAS" },
    { n: "03", k: "DAYS OF SONGKRAN" },
  ],
  days: [
    {
      day: "01", date: "9", ground: "krabi", tag: "KRABI · ARRIVAL", title: "HELLO, KRABI", where: "ARRIVE IN KRABI", short: "KRABI",
      beats: [
        { when: "DAY", what: "Arrive in Krabi. Your trip leader is waiting" },
        { when: "DAY", what: "Check in, first swim, first cold drink" },
        { when: "GOLDEN HOUR", what: "First sunset between the limestone at Ao Nang" },
        { when: "AFTER DARK", what: "The welcome dinner: one long table, everyone meets properly" },
        { when: "LATE", what: "Then the first night out: Ao Nang's beach bars" },
      ],
      stay: "Krabi",
      slot: still(photos.krabiStack, "A limestone sea stack off a Krabi beach, one longtail moored in green water", "40% 50%"), scribble: "hi, strangers",
    },
    {
      day: "02", date: "10", ground: "phiphi", tag: "KRABI · THE PHI PHI TOUR", title: "THE PHI PHI TOUR", where: "KRABI → PHI PHI → KRABI", short: "PHI PHI",
      beats: [
        { when: "MORNING", what: "Out by boat to the Phi Phi islands" },
        { when: "DAY", what: "Maya Bay, the cove from the postcards" },
        { when: "DAY", what: "Pileh Lagoon: swim in the water that glows green" },
        { when: "DAY", what: "Snorkelling over the reef, then the coves" },
        { when: "GOLDEN HOUR", what: "Back across the water as the light goes" },
        { when: "AFTER DARK", what: "Last night in Krabi, with the crew" },
      ],
      stay: "Krabi", move: { how: "Out to Phi Phi by boat, and back", mode: "boat" },
      slot: still(photos.phiphiAerial, "The Phi Phi islands from the air, turquoise water dotted with boats", "50% 58%"), scribble: "water you can see through",
    },
    {
      day: "03", date: "11", ground: "samui", tag: "KOH SAMUI · THE GULF", title: "HELLO, KOH SAMUI", where: "KRABI → KOH SAMUI", short: "SAMUI",
      beats: [
        { when: "MORNING", what: "Breakfast, then the road across to the Gulf coast" },
        { when: "DAY", what: "Ferry over to Koh Samui, check in, pool" },
        { when: "GOLDEN HOUR", what: "Chaweng Beach: first look at the other sea" },
        { when: "AFTER DARK", what: "Dinner, then Soi Green Mango" },
      ],
      stay: "Koh Samui", move: { how: "Road to the Gulf coast, then the ferry", mode: "ferry" },
      slot: clip(footage.samui, "Koh Samui from the air, turquoise water and a white beach", "50% 50%"), scribble: "andaman → gulf",
    },
    {
      day: "04", date: "12", ground: "samui", tag: "KOH SAMUI · WARM-UP", title: "THE WARM-UP", where: "KOH SAMUI", short: "SAMUI",
      beats: [
        { when: "MORNING", what: "A slow morning, a long breakfast" },
        { when: "DAY", what: "Pool day: music, sun and the first water guns" },
        { when: "DAY", what: "Fisherman's Village in Bophut, and the Hin Ta Hin Yai rocks" },
        { when: "GOLDEN HOUR", what: "Sunset on the Gulf" },
        { when: "AFTER DARK", what: "Samui's big night out, the eve of Songkran" },
      ],
      stay: "Koh Samui",
      slot: clip(footage.poolparty, "Friends dancing by a pool with water guns", "50% 40%"), scribble: "practice round",
    },
    {
      day: "05", date: "13", ground: "songkran", tag: "PHUKET · SONGKRAN DAY 1", title: "SONGKRAN BEGINS", where: "KOH SAMUI → PHUKET", short: "SONGKRAN", peak: true,
      beats: [
        { when: "MORNING", what: "Across to Phuket on the morning Thai New Year begins" },
        { when: "DAY", what: "Drop the bags, pouch the phones, pick up the water guns" },
        { when: "DAY", what: "The first water fight: the whole island is in it" },
        { when: "AFTER DARK", what: "Dry off, then Bangla Road, still wet" },
      ],
      stay: "Phuket", move: { how: "Samui → Phuket, the morning of the 13th", mode: "road" },
      slot: clip(footage.fight, "A street water fight from the air", "50% 50%"), scribble: "day one. zero dry.",
    },
    {
      day: "06", date: "14", ground: "songkran", tag: "PHUKET · SONGKRAN DAY 2", title: "THE BIG ONE", where: "PATONG · PHUKET", short: "SONGKRAN", peak: true,
      beats: [
        { when: "MORNING", what: "Late breakfast. Reload" },
        { when: "DAY", what: "Patong all day: buckets, hoses, pickups with water tanks" },
        { when: "DAY", what: "Din sor pong: the cool white paste on your cheeks" },
        { when: "GOLDEN HOUR", what: "Sunset on the west coast, soaked" },
        { when: "AFTER DARK", what: "The big night out" },
      ],
      stay: "Phuket",
      slot: clip(footage.pickup, "Friends in the back of a pickup on a sunny street", "50% 50%"), scribble: "the one we came for",
    },
    {
      day: "07", date: "15", ground: "songkran", tag: "PHUKET · SONGKRAN DAY 3", title: "THE LAST SPLASH", where: "PHUKET", short: "SONGKRAN", peak: true,
      beats: [
        { when: "MORNING", what: "Old Phuket Town: colourful shophouses, street food" },
        { when: "DAY", what: "One last water fight, with everything you've got left" },
        { when: "GOLDEN HOUR", what: "The sunset session, all together" },
        { when: "AFTER DARK", what: "The last night out" },
        { when: "LATE", what: "Bangla Road till the lights come up" },
      ],
      stay: "Phuket",
      slot: clip(footage.splash, "Friends splashing each other in a pool", "50% 50%"), scribble: "one more round",
    },
    {
      day: "08", date: "16", ground: "phuket", tag: "PHUKET · THE WAY HOME", title: "THE MORNING AFTER", where: "PHUKET → HOME", short: "HOME",
      beats: [
        { when: "DAY", what: "Slow breakfast, last swim, the flight home. Finally dry" },
      ],
      stay: "Home", move: { how: "Fly home from Phuket", mode: "flight" },
      slot: still(photos.kalim, "A pink and orange sunset over a rocky Phuket beach", "50% 60%"), scribble: "same crew, next plot?",
    },
  ] as const satisfies readonly ItineraryDay[],
};

/* ------------------------------------------------------------------ */
/* included                                                            */
/* ------------------------------------------------------------------ */

export const included = {
  label: "WHAT'S INCLUDED",
  headline: "The plot is handled. You just show up wet.",
  confirmed: false,
  pending: "This list is being finalised. You get the final version in writing before you pay anything.",
  items: [
    { k: "STAYS", v: "3 and 4-star properties in Krabi, Koh Samui and Phuket, shared rooms, breakfast on the house" },
    { k: "TRANSFERS", v: "Every move on the route: around Krabi, across to Koh Samui by road and ferry, and on to Phuket" },
    { k: "MEALS", v: "Daily breakfast, the welcome dinner and the group dinners named in the itinerary" },
    { k: "ACTIVITIES", v: "The Phi Phi tour by boat: Maya Bay, Pileh Lagoon, snorkelling and the coves" },
    { k: "TRIP LEADER", v: "With the group from the first night to the last" },
    { k: "GROUP EXPERIENCES", v: "The welcome night, three days of Songkran together, and the nights we plan together" },
  ],
  excluded: ["Flights to and from Thailand", "Drinks", "Meals other than those mentioned in the itinerary", "Club and party entries", "Water guns (yes, really)", "Personal expenses", "Travel insurance"],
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
    { k: "PERFECT TIMING.", v: "Phuket for all three days of Songkran." },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* cast, close, chrome                                                 */
/* ------------------------------------------------------------------ */

export const cast = {
  bridge: ["THE ISLANDS ARE THE SETTING. THE PEOPLE ARE THE PLOT.", "Small group. Every seat cast."] as [string, string],
  composition: {
    title: "SMALL GROUP.",
    body: "We're looking for the ones who'll be first in the water fight, last out of the pool, and somehow still make the ferry.",
    disclaimer: "Basically, good vibes only.",
    extra: ["And yes, 10/10s only.", "Not the looks kind. The energy kind."],
  },
} as const;

export const finalCta = {
  headline: ["NOBODY STAYS DRY.", "NOBODY WANTS TO."] as const,
  sub: "Four chapters, one crew, three days of the world's biggest water fight. Seats are cast, not sold.",
  primary: { label: "PRE-REGISTER", href: preRegisterHref },
  secondary: { label: "BACK TO THE START", href: "#top" },
} as const;

export const sticky = {
  label: "PRE-REGISTER",
  short: "I'M IN",
  href: preRegisterHref,
  meta: "THAILAND · SONGKRAN EDITION",
  line: "9–16 Apr · from ₹49,999, first 5 spots",
} as const;

export const credits = {
  label: "PHOTOGRAPHS & FOOTAGE",
  note: "The Krabi, Phi Phi, Koh Samui and Phuket landscape frames were taken at those places. Every water fight, pool and party clip is mood from elsewhere: not Phuket's Songkran, not the stays we book, and nobody in them is on this trip. Thank you to:",
} as const;

/**
 * Thailand has its own WhatsApp line, separate from the site-wide number in
 * NEXT_PUBLIC_WHATSAPP_NUMBER. Digits only, country code included.
 */
export const contactLine = {
  whatsapp: "917065555549",
  prefill: "Hey Plot Twist 💦 tell me about Thailand: Songkran Edition",
  pricePrefill: "Hey Plot Twist 💦 can I get the details for Thailand: Songkran Edition (9–16 April)?",
} as const;
