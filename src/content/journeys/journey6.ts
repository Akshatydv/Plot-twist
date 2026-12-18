/**
 * JOURNEY 6 — BALI. One island, a thousand plot twists. 20–27 March 2027.
 * Seminyak (3 nights) → Gili Trawangan (2) → Ubud (2).
 *
 * Same shape as journey5.ts: this journey renders the "bali" variant and ALL
 * of its copy lives in content/bali.ts. What is here is what the registry
 * needs, plus a parked hunt so the contract is complete.
 *
 * Not the same journey as JOURNEY_BALI (id "BALI"), the retired 2026 mystery
 * page: that one keeps its id and storage key so its old applications still
 * read, and has moved to the slug "bali-mystery" so this page can own
 * /journey/bali.
 *
 * ─── KEEP IN STEP ───────────────────────────────────────────────────────────
 * `seo` repeats the dates and the from-price in content/bali.ts. Change both
 * or neither.
 *
 * ─── THE PARKED HUNT ────────────────────────────────────────────────────────
 * Ladder, clues, scramble and rewards are unused by this variant. The rungs
 * lean on well-known facts and were not researched one by one: verify every
 * rung before flipping this journey to "mystery". No rung writes the
 * destination's name — the invariant in index.ts enforces that.
 */

import { brand } from "@/content/site";
import { DEFAULT_REWARD_WEIGHTS, REWARD_POOL } from "@/content/rewards";
import type { JourneyConfig } from "./types";

export const JOURNEY_6: JourneyConfig = {
  id: "JOURNEY 6",
  slug: "bali",
  displayName: "Bali · March 2027",
  nav: { label: "BALI", kicker: "20–27 MARCH 2027" },
  campaignId: "journey06_launch",
  seo: {
    title: "Bali Group Trip, Holi Edition, 20–27 March 2027 | Plot Twist",
    description:
      "7 nights, 6 places: Seminyak, Canggu, Uluwatu, Gili T, Nusa Penida and Ubud. Beach clubs and Holi, Gili by bicycle, then the jungle, ATVs and waterfalls. From ₹49,999, flights excluded.",
    destination: "Seminyak, Canggu, Uluwatu, Gili Trawangan, Nusa Penida & Ubud, Bali, Indonesia",
    image: "/videos/bali/hero-poster.jpg",
    startDate: "2027-03-20",
    endDate: "2027-03-27",
  },

  pageVariant: "bali",
  storageKey: "plottwist.plot.j06.v1",

  destination: {
    name: "Bali",
    accepted: ["bali", "indonesia", "ubud", "seminyak", "gili", "gilitrawangan", "canggu", "uluwatu", "nusapenida"],
  },

  /** Unused by the bali variant (its hero is BaliHero). Kept destination-free. */
  hero: {
    eyebrow: "LIMITED SEATS, AGES 18–30",
    sideNote: { big: ["THREE WORLDS.", "ONE STORY."], invite: "COME GET CAST." },
    photo: {
      src: "/videos/bali/villa-pool-poster.jpg",
      alt: "An infinity pool under palms at sunset",
      objectPosition: "50% 60%",
    },
  },

  story: { frames: [] },

  casting: {
    stamp: "CASTING — ONE ISLAND, THREE WORLDS",
    photos: [
      { src: "/videos/bali/kelingking-poster.jpg", alt: "A cliff headland over turquoise water", note: "chapter 01" },
      { src: "/videos/bali/gili-aerial-poster.jpg", alt: "An island beachfront from the air", note: "chapter 02" },
      { src: "/videos/bali/terraces-poster.jpg", alt: "Rice terraces from the air", note: "chapter 03" },
    ],
  },

  /* ---------------------------------------------------------------- */
  /* parked — see the header note                                      */
  /* ---------------------------------------------------------------- */

  clues: [
    {
      id: "clue-01",
      index: "01",
      eyebrow: "DEPARTURE",
      title: "THE FLIGHT",
      kind: "flight",
      line: "You will need a passport and very little else.",
      hint: "South-east, over the equator.",
      from: "YOU",
      to: "??? ?????",
      seat: "01 OF ??",
    },
    {
      id: "clue-02",
      index: "02",
      eyebrow: "LOOK CLOSER",
      title: "THE LANDSCAPE",
      kind: "photo",
      line: "Look closer.",
      hint: "Something's hiding in plain sight.",
      photo: { src: "/videos/bali/terraces-poster.jpg", alt: "Rice terraces from the air" },
      hotspot: { x: 52, y: 48 },
    },
    {
      id: "clue-03",
      index: "03",
      eyebrow: "ONE MORE THING",
      title: "THE LAST CLUE",
      kind: "twist",
      line: "This one isn't here.",
      hint: "You'll have to leave the website.",
      reveal: brand.instagram,
      href: brand.instagramUrl,
      evidence: {
        meta: "INTERCEPTED · NOT FILED ON THIS SITE",
        stamp: "OUTSIDE THE PLOT",
        annotation: "last stop.",
        micro: "the internet is bigger than this page.",
        cta: "OPEN INSTAGRAM",
      },
    },
  ],

  flightScramble: ["▮ ▮ ▮ ▮", "I S L A N D", "▮▮▮▮", "J U N G L E", "G I L I"],

  ladder: [
    { step: "01", kicker: "SOMEWHERE WARM", reveal: "Across the equator. Shorts, all week.", note: "could be anywhere." },
    { step: "02", kicker: "NARROWING IT", reveal: "An archipelago of more than seventeen thousand islands.", note: "hmm. getting warmer." },
    { step: "03", kicker: "THE TELL", reveal: "Rice terraces in steps of green, and temples with split gates.", note: "okay, you have a theory." },
    { step: "04", kicker: "CONFIRMATION", reveal: "Three tiny islands next door where there are no cars at all.", note: "this feels suspicious now." },
    { step: "05", kicker: "LAST ONE", reveal: "The island of the gods.", note: "you definitely know." },
  ],

  solvedBody: "Seven nights, three worlds: the beach clubs, the islands and the jungle — and the seats are still open.",

  rewards: {
    pool: REWARD_POOL,
    weightsByClueProgress: DEFAULT_REWARD_WEIGHTS,
    envelopeMark: "ONE ISLAND, THREE WORLDS",
  },
};
