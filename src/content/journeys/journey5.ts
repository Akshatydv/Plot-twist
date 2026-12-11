/**
 * JOURNEY 5 — THAILAND: SONGKRAN EDITION. (Was The After Hours Club.)
 * Krabi → Phi Phi → Koh Samui → Songkran in Phuket, 9–16 April 2027.
 *
 * Same shape as journey4.ts: this journey renders the "afterhours" variant and
 * ALL of its copy lives in content/afterhours.ts. What is here is what the
 * registry needs, plus a parked hunt so the contract is complete.
 *
 * ─── NOT CONFIRMED ──────────────────────────────────────────────────────────
 * Dates are confirmed: 9–16 April 2027 (keep `seo` in step with
 * `trip.dates` in content/afterhours.ts). No price ("request for price"), no seat count.
 *
 * ─── IN THE MENU ───────────────────────────────────────────────────────────
 * Listed in the masthead menu as THAILAND · SONGKRAN EDITION. Remove `nav`
 * to take it back out (the page stays reachable at /journey/thailand).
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

export const JOURNEY_5: JourneyConfig = {
  id: "JOURNEY 5",
  slug: "thailand",
  displayName: "Thailand · Songkran Edition",
  nav: { label: "THAILAND", kicker: "SONGKRAN EDITION" },
  campaignId: "journey05_launch",
  seo: {
    title: "Songkran 2027 Group Trip: Krabi, Phi Phi, Koh Samui & Phuket | Plot Twist",
    description:
      "Thailand: Songkran Edition, 9–16 April 2027. Krabi, a Phi Phi boat day and Koh Samui, then three days of Songkran, the world's biggest water fight, in Phuket.",
    destination: "Krabi, Phi Phi, Koh Samui & Phuket, Thailand",
    image: "/videos/thailand/songkran/hero-poster.jpg",
    startDate: "2027-04-09",
    endDate: "2027-04-16",
  },

  pageVariant: "afterhours",
  storageKey: "plottwist.plot.j05.v1",

  destination: {
    name: "Thailand",
    accepted: ["thailand", "phuket", "krabi", "phiphi", "kohphangan", "phangan", "kohphiphi"],
  },

  /** Unused by the afterhours variant (its hero is AfterHero). Kept destination-free. */
  hero: {
    eyebrow: "LIMITED SEATS, AGES 18–30",
    sideNote: { big: ["FOUR CHAPTERS.", "ONE WATER FIGHT."], invite: "COME GET CAST." },
    photo: {
      src: "/photos/home/thailand-krabi.jpg",
      alt: "A longtail boat on the sand at sunset",
      objectPosition: "50% 55%",
    },
  },

  story: { frames: [] },

  casting: {
    stamp: "CASTING — SONGKRAN EDITION",
    photos: [
      { src: "/photos/thailand/days/day-02.jpg", alt: "Islands from the air: cliffs, green and turquoise water", note: "chapter 02" },
      { src: "/photos/home/thailand-krabi.jpg", alt: "A longtail boat at sunset", note: "last light" },
      { src: "/videos/thailand/songkran/splash-poster.jpg", alt: "Friends splashing each other in a pool", note: "songkran" },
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
      hint: "East, then south.",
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
      photo: { src: "/photos/thailand/water.jpg", alt: "A wooden boat beneath a limestone cliff" },
      hotspot: { x: 58, y: 62 },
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

  flightScramble: ["▮ ▮ ▮", "M O O N", "▮▮▮▮▮", "I S L A N D S", "A F T E R"],

  ladder: [
    { step: "01", kicker: "SOMEWHERE WARM", reveal: "A short flight east. Shorts, all week.", note: "could be anywhere." },
    { step: "02", kicker: "NARROWING IT", reveal: "Two seas, one on each side of a long, thin peninsula.", note: "hmm. getting warmer." },
    { step: "03", kicker: "THE TELL", reveal: "Wooden longtail boats under limestone cliffs that rise straight out of the water.", note: "okay, you have a theory." },
    { step: "04", kicker: "CONFIRMATION", reveal: "Once a month, a whole beach parties under the full moon.", note: "this feels suspicious now." },
    { step: "05", kicker: "LAST ONE", reveal: "It used to be called Siam.", note: "you definitely know." },
  ],

  solvedBody: "Thailand. Four chapters and the world's biggest water fight — and the seats are still open.",

  rewards: {
    pool: REWARD_POOL,
    weightsByClueProgress: DEFAULT_REWARD_WEIGHTS,
    envelopeMark: "SONGKRAN EDITION",
  },
};
