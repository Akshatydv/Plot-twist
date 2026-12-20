/**
 * THE WORLDS — every journey as the homepage shows it.
 *
 * ─── WHY THIS IS SEPARATE FROM content/home.ts ─────────────────────────────
 * It reads the journey registry and the two journey content files so dates,
 * durations and prices are DERIVED, never retyped — the homepage cannot say
 * ₹15,000 while the Goa page says ₹14,999. That makes it heavy, so it is only
 * ever imported by server components (components/home/HomePage.tsx), which
 * hand plain data down to the client sections.
 *
 * ─── ADDING A JOURNEY ──────────────────────────────────────────────────────
 * One entry in WORLDS below. `journey: null` with `href: null` is a world
 * with no page yet — it renders as COMING SOON, with no price and no dates,
 * and its CTA follows the story on Instagram instead of a dead link.
 * The order of this array is the order of the page.
 */

import "server-only";
import { journeyById, journeyHref } from "@/content/journeys";
import { GOA, facts as goaFacts, price as goaPrice } from "@/content/goa";
import { trip as slTrip, price as slPrice } from "@/content/srilanka";
import { trip as ahTrip, itinerary as ahItinerary, included as ahIncluded } from "@/content/afterhours";
import { trip as blTrip, fromPrice as blFrom, included as blIncluded } from "@/content/bali";
import { price as goaJanPrice } from "@/content/goaDec";
import { brand } from "@/content/site";
import { MEDIA, type MediaSlot } from "@/content/home";

export type WorldTheme = {
  /** The world's ground colour — what the screen turns into as you arrive. */
  bg: string;
  fg: string;
  /** The loud one. Name, rules, the CTA slab's shadow. */
  accent: string;
  /** The quiet one. Kicker, vibes separator. */
  accent2: string;
  /** How the destination name is set — the single biggest identity lever. */
  type: "brush" | "serif" | "display" | "neon";
  /** Legibility scrim over the media, darkest where the copy sits. */
  scrim: string;
};

export type World = {
  key: string;
  /**
   * Worlds that share a destination share a group: the hero lists the group
   * once, with each edition's dates beneath it. `editionLabel` names the edition.
   */
  group?: string;
  editionLabel?: string;
  /** The registry id, for analytics. Never the destination name. */
  journeyId: string | null;
  href: string | null;
  /** Outbound fallback when there's no page yet. */
  followHref: string;
  /** The big name on the world's own panel. */
  name: string;
  /** A second line under the name on the panel, e.g. the edition. */
  subname?: string;
  /** One or two words for the hero's "where to?" row, set small beside the name ("Songkran Edition"). */
  edition?: string;
  /**
   * What the trip is CALLED in lists — the hero's "where to?" row, the menu and
   * the departures board. It can be longer than `name`: Thailand's panel says
   * THAILAND (the neon type would overflow a phone with more), but the trip
   * people are choosing is THAILAND + EDC.
   */
  label: string;
  kicker: string;
  tagline: string;
  vibes: string[];
  dates: string | null;
  datesShort: string | null;
  duration: string | null;
  price: string | null;
  status: { label: string; open: boolean };
  /**
   * THE FINE PRINT, as the trip's own page already states it — "Flights,
   * alcohol and personal spends aren't in it", "the festival pass is not
   * included". Read from each trip's content file, never retyped, so the
   * landing page can only ever say what the journey page says. The trust
   * section prints it large because showing it is the point.
   */
  fineprint: string | null;
  media: MediaSlot;
  theme: WorldTheme;
};

/** "FROM ₹14,999 / PERSON" → "₹14,999". The page says FROM itself. */
function rupees(amount: string): string | null {
  return amount.match(/₹[\d,]+/)?.[0] ?? null;
}

/** "20–24 NOV 2026" → "NOV 20–24", for the compact departures board. */
function shortDates(full: string): string {
  const m = full.match(/^(\d+[–-]\d+)\s+([A-Za-z]+)/);
  return m ? `${m[2].toUpperCase()} ${m[1]}` : full;
}

/** "29 December 2026 — 4 January 2027" → "29 DEC 2026 — 4 JAN 2027": the long form, kept short enough for a four-column facts row. */
function abbreviateMonths(full: string): string {
  return full.replace(/([A-Za-z]{3})[a-z]+/g, (_, three: string) => three).toUpperCase();
}

/** "4 days · 3 nights" → "4 DAYS · 3 NIGHTS", read from the Goa call sheet. */
function goaDuration(): string {
  return (goaFacts.basics.find((b) => b.k === "HOW LONG")?.v ?? GOA.days).toUpperCase();
}

function hrefFor(id: string): string | null {
  const j = journeyById(id);
  return j ? journeyHref(j) : null;
}

/**
 * Sri Lanka, Thailand (Songkran Edition), Bali, then Goa (18–21 Dec, then New Year's; parked). Bir × Barot and Thailand × EDC are retired.
 * Kickers carry no journey numbers — trips are named by place only.
 */
const noNumber = (k: string) => k.replace(/^JOURNEY\s*\d+\s*[·—-]\s*/i, "").trim();

const WORLD_LIST: World[] = [
  {
    key: "srilanka",
    // Journey 4 — built as its own page (content/srilanka.ts, /journey/4). Dates,
    // length and price are read from there; nothing below is typed twice.
    journeyId: "JOURNEY 4",
    href: hrefFor("JOURNEY 4"),
    followHref: brand.instagramUrl,
    name: "SRI LANKA",
    label: "SRI LANKA",
    edition: "New Year's",
    // The price line from content/srilanka.ts: tiers and "flights not included".
    fineprint: slPrice.confirmed ? slPrice.note : slPrice.pendingNote,
    kicker: journeyById("JOURNEY 4")?.nav?.kicker ?? "JOURNEY 4",
    tagline: "A slow southern Sri Lanka escape. One New Year.",
    vibes: ["GALLE", "SURF COAST", "NEW YEAR'S EVE", "ELLA"],
    // With the year on both ends: this one crosses into 2027, and "29 DEC — 4 JAN" alone doesn't say so.
    dates: abbreviateMonths(slTrip.datesLong),
    datesShort: slTrip.dates,
    duration: slTrip.length,
    // ₹54,999, read from content/srilanka.ts.
    price: slPrice.confirmed ? rupees(slPrice.amount) : null,
    status: { label: "SOLD OUT", open: false },
    media: MEDIA.SRILANKA_VIDEO,
    theme: {
      bg: "#1B1206",
      fg: "#FFF1DC",
      accent: "#F2A23A",
      accent2: "#FFD79A",
      type: "display",
      scrim:
        // Heavier through the middle than the other worlds: the bright coastal frames are
        // busy exactly where the facts sit, and white type on it needs a real floor.
        "linear-gradient(180deg,rgba(27,18,6,0.5) 0%,rgba(27,18,6,0.05) 26%,rgba(27,18,6,0.62) 46%,rgba(22,13,4,0.86) 64%,rgba(18,10,3,0.96) 100%)",
    },
  },
  {
    key: "goaopener",
    group: "goa",
    editionLabel: "Republic Day Weekend",
    // Goa, 23–26 Jan 2027: the Republic Day weekend (was the 18–21 Dec Season Opener). Price from content/goaDec.ts.
    journeyId: "GOA-JAN-2027",
    href: hrefFor("GOA-JAN-2027"),
    followHref: brand.instagramUrl,
    name: "GOA",
    label: "GOA · REPUBLIC DAY WEEKEND",
    fineprint: goaJanPrice.confirmed ? goaJanPrice.note : goaJanPrice.pendingNote,
    kicker: "REPUBLIC DAY WEEKEND",
    tagline: "A luxury villa, a yacht sundowner and the long weekend. All the right people.",
    vibes: ["LUXURY VILLA", "YACHT SUNDOWNER", "POOL PARTIES", "NIGHTLIFE"],
    dates: "23–26 JAN 2027",
    datesShort: "23–26 JAN",
    duration: "4 DAYS · 3 NIGHTS",
    price: goaJanPrice.confirmed ? rupees(goaJanPrice.amount) : "ON REQUEST",
    status: { label: "APPLICATIONS OPEN", open: true },
    media: MEDIA.GOA_VIDEO,
    theme: {
      bg: "#1F1410",
      fg: "#FFF1DC",
      accent: "#FF7A3D",
      accent2: "#FFE9A8",
      type: "brush",
      scrim:
        "linear-gradient(180deg,rgba(31,20,16,0.5) 0%,rgba(31,20,16,0.05) 35%,rgba(31,20,16,0.4) 60%,rgba(31,20,16,0.92) 100%),linear-gradient(90deg,rgba(43,15,28,0.45) 0%,transparent 60%)",
    },
  },
  {
    key: "afterhours",
    // Journey 5 — Thailand: Songkran Edition (content/afterhours.ts). Dates are set; the
    // price is on request, so it renders as the page says it.
    journeyId: "JOURNEY 5",
    href: hrefFor("JOURNEY 5"),
    followHref: brand.instagramUrl,
    name: "THAILAND",
    // The edition sits under the name on the panel, and in the hero list as "Thailand — Songkran Edition".
    subname: "SONGKRAN EDITION",
    label: "THAILAND — SONGKRAN EDITION",
    edition: "Songkran Edition",
    fineprint: `Not included: ${ahIncluded.excluded.join(", ").toLowerCase()}. From ₹49,999 for the first 5 spots (till 25 Dec), then ₹54,999 till 1 Jan and ₹59,999 from 2 Jan.`,
    kicker: journeyById("JOURNEY 5")?.nav?.kicker ?? "SONGKRAN EDITION",
    tagline: "Krabi, Phi Phi and Samui. Then Songkran in Phuket: the world's biggest water fight.",
    vibes: ["SONGKRAN", "PHI PHI", "KOH SAMUI", "KRABI"],
    dates: ahTrip.dates.confirmed ? ahTrip.dates.long : ahTrip.dates.pending.toUpperCase(),
    datesShort: ahTrip.dates.confirmed ? ahTrip.dates.value : "APRIL 2027",
    duration: `${ahItinerary.days.length} DAYS`,
    // Not a rupee figure, so the panel labels it PRICE rather than FROM.
    price: ahTrip.price.confirmed ? rupees(ahTrip.price.value) : "ON REQUEST",
    status: { label: "APPLICATIONS OPEN", open: true },
    // The Thailand page's own hero cut (public/videos/thailand/songkran, make-songkran-web.js).
    media: {
      video: { src: "/videos/thailand/songkran/hero.mp4", srcMobile: "/videos/thailand/songkran/hero-tall.mp4" },
      poster: "/videos/thailand/songkran/hero-poster.jpg",
      reel: [{ kind: "image", src: "/videos/thailand/songkran/hero-poster.jpg", focal: "50% 50%" }],
    },
    theme: {
      bg: "#2b0f1c",
      fg: "#ffffff",
      accent: "#ff4f87",
      accent2: "#ffb3cc",
      type: "display",
      scrim:
        "linear-gradient(180deg,rgba(43,15,28,0.5) 0%,rgba(43,15,28,0.05) 30%,rgba(43,15,28,0.55) 50%,rgba(30,8,20,0.88) 68%,rgba(20,5,14,0.96) 100%)",
    },
  },
  {
    key: "bali",
    // Journey 6 — Bali, 20–27 March 2027 (content/bali.ts). Dates, length, price and the fine print are read from there.
    journeyId: "JOURNEY 6",
    href: hrefFor("JOURNEY 6"),
    followHref: brand.instagramUrl,
    name: "BALI",
    subname: "HOLI EDITION",
    label: "BALI — HOLI EDITION",
    edition: "Holi Edition",
    fineprint: `Not included: ${blIncluded.excluded.join(", ").toLowerCase()}. The final inclusions list is confirmed in writing before you pay.`,
    kicker: journeyById("JOURNEY 6")?.nav?.kicker ?? "20–27 MARCH 2027",
    tagline: "Beach clubs, cliffs and colour. Bicycles and blue water. Then jungle, mud and waterfalls.",
    vibes: ["SEMINYAK", "CANGGU", "ULUWATU", "GILI T", "NUSA PENIDA", "UBUD"],
    dates: blTrip.dates.value,
    datesShort: "20–27 MAR",
    duration: `${blTrip.duration.days} DAYS`,
    price: blFrom(),
    status: { label: "APPLICATIONS OPEN", open: true },
    // The Bali page's own hero cut (public/videos/bali, make-bali-web.js).
    media: {
      video: { src: "/videos/bali/hero.mp4", srcMobile: "/videos/bali/hero-tall.mp4" },
      poster: "/videos/bali/hero-poster.jpg",
      reel: [{ kind: "image", src: "/videos/bali/hero-poster.jpg", focal: "50% 50%" }],
    },
    theme: {
      bg: "#0d2219",
      fg: "#fbf4ea",
      accent: "#ff4f87",
      accent2: "#b9e27a",
      type: "display",
      scrim:
        "linear-gradient(180deg,rgba(13,34,25,0.5) 0%,rgba(13,34,25,0.05) 30%,rgba(13,34,25,0.55) 50%,rgba(9,24,17,0.88) 68%,rgba(6,16,11,0.96) 100%)",
    },
  },
  {
    key: "goa",
    group: "goa",
    editionLabel: "New Year's",
    journeyId: "JOURNEY 1",
    href: hrefFor("JOURNEY 1"),
    followHref: brand.instagramUrl,
    name: "GOA",
    label: "GOA · NEW YEAR'S",
    fineprint: goaPrice.confirmed ? goaPrice.note : goaPrice.pendingNote,
    kicker: "NEW YEAR'S EDITION",
    tagline: "One countdown. One yacht. Zero early nights.",
    vibes: ["PARTY", "BEACHES", "YACHTS", "PEOPLE"],
    dates: "30 DEC 2026 — 2 JAN 2027",
    datesShort: "30 DEC – 2 JAN",
    duration: goaDuration(),
    price: goaPrice.confirmed ? rupees(goaPrice.amount) : "ON REQUEST",
    status: { label: "APPLICATIONS OPEN", open: true },
    media: MEDIA.GOA_VIDEO,
    theme: {
      bg: "#1A0D0A",
      fg: "#FFF1DC",
      accent: "#FF4F87",
      accent2: "#FFE9A8",
      type: "brush",
      scrim:
        "linear-gradient(180deg,rgba(26,13,10,0.55) 0%,rgba(26,13,10,0.05) 35%,rgba(26,13,10,0.35) 60%,rgba(26,13,10,0.92) 100%),linear-gradient(90deg,rgba(43,15,28,0.55) 0%,transparent 60%)",
    },
  },
];

/**
 * PARKED, NOT DELETED. Goa New Year's is off the landing page (its URL redirects to the Republic Day weekend). Goa · Republic Day Weekend is shown.
 * The two Goa entries stay in WORLD_LIST, and the Goa journeys, pages, PDFs and posters are all still
 * live at their own URLs. To bring a trip back to the landing page, remove its key from this set.
 */
const PARKED_KEYS = new Set<string>(["goa"]);

/** Every trip the registry knows about, including parked ones. */
export const ALL_WORLDS: World[] = WORLD_LIST.map((w) => ({ ...w, kicker: noNumber(w.kicker) }));

/** What the landing page, its nav, hero, cards, ledger and "where next" render. */
export const WORLDS: World[] = ALL_WORLDS.filter((w) => !PARKED_KEYS.has(w.key));

// A world pointing at a journey that isn't in the registry would render a
// dead ENTER button, and one pointing at a RETIRED journey would send visitors
// to a URL that just bounces them home. Fail the build instead. (Bali, Journey
// 01, is retired and deliberately not listed above — see `retired` in
// content/journeys/types.ts.)
for (const w of ALL_WORLDS) {
  if (!w.journeyId) continue;
  const j = journeyById(w.journeyId);
  if (!w.href || !j) {
    throw new Error(`Homepage world "${w.key}" points at ${w.journeyId}, which is not in the journey registry.`);
  }
  if (j.retired) {
    throw new Error(`Homepage world "${w.key}" points at ${w.journeyId}, which is retired.`);
  }
}
