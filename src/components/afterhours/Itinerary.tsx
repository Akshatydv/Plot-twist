"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ahIndex, itinerary, week, type DayGround, type ItineraryDay } from "@/content/afterhours";
import { SectionLabel } from "../Bits";
import { Focus, Footage, MaskLines, useCalm } from "../bir/Scenery";
import { RouteMap } from "./Week";
import { Moon } from "./Openers";

/**
 * 03 · THE ITINERARY — the seven days (20th to 26th) as a deck of cards.
 *
 * The header is the fifteen-second version: the route map, four numbers, and
 * a strip of seven day tiles you can tap to jump. Then the deck: one card per
 * day, each pinned under the last so they stack as you scroll, the ones
 * behind sinking back a little. Every card wears its place's ground (dusk
 * Krabi, soft-pink Samui, black Full Moon, white Phi Phi, pink Phuket), so
 * the colour alone tells you where you are in the week.
 *
 * Only the card in front plays its clip; the ones underneath show their
 * still, so seven cards never mean seven decoders. Under reduced motion the
 * cards still stack (that's layout, not animation) but nothing scales.
 */

type Ground = { bg: string; fg: string; accent: string; muted: string; rule: string };
const GROUNDS: Record<DayGround, Ground> = {
  phuket: { bg: "var(--ah-pink)", fg: "#ffffff", accent: "var(--ah-dusk)", muted: "rgba(255,255,255,0.78)", rule: "rgba(255,255,255,0.35)" },
  phiphi: { bg: "#ffffff", fg: "var(--ah-dusk)", accent: "var(--ah-pink)", muted: "rgba(43,15,28,0.68)", rule: "rgba(43,15,28,0.14)" },
  krabi: { bg: "var(--ah-dusk)", fg: "#ffffff", accent: "var(--ah-pink)", muted: "rgba(255,255,255,0.7)", rule: "rgba(255,255,255,0.16)" },
  samui: { bg: "var(--ah-pink-soft)", fg: "var(--ah-dusk)", accent: "var(--ah-pink-deep)", muted: "rgba(43,15,28,0.7)", rule: "rgba(43,15,28,0.16)" },
  fullmoon: { bg: "#07040a", fg: "#ffffff", accent: "var(--ah-pink-hot)", muted: "rgba(255,255,255,0.68)", rule: "rgba(255,255,255,0.14)" },
};
const MOVE_ICON = { ferry: "⛴", boat: "⛵", road: "⟶", flight: "✈" } as const;
const EASE = [0.22, 1, 0.36, 1] as const;
/** 20 → TH, 21 → ST, 22 → ND, 23 → RD. */
const ord = (d: string) => {
  const n = Number(d);
  if (n % 100 >= 11 && n % 100 <= 13) return "TH";
  return ({ 1: "ST", 2: "ND", 3: "RD" } as Record<number, string>)[n % 10] ?? "TH";
};

/* ------------------------------------------------------------------ */
/* one card                                                            */
/* ------------------------------------------------------------------ */

function DayCard({ d, i, total, progress, live }: { d: ItineraryDay; i: number; total: number; progress: MotionValue<number>; live: boolean }) {
  const reduce = useCalm();
  const g = GROUNDS[d.ground];
  // the cards behind sink back as the deck grows on top of them
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - i) * 0.025]);
  const photoY = useTransform(progress, [Math.max(0, (i - 1) / total), (i + 1) / total], ["-6%", "6%"]);

  return (
    <div id={`day-${d.day}`} className="sticky top-0 flex h-[100svh] items-start justify-center px-3 sm:px-8 lg:px-14">
      <motion.article
        aria-label={`Day ${d.day}: ${d.title}`}
        className="relative mt-[4.6rem] flex h-[calc(100svh-10.5rem)] max-h-[720px] min-h-[440px] ring-1 ring-white/10 w-full max-w-[1200px] origin-top flex-col overflow-hidden rounded-[18px] shadow-[0_-18px_60px_-20px_rgba(0,0,0,0.55)] sm:mt-[5.2rem] sm:h-[calc(100svh-8rem)] lg:flex-row"
        style={{ background: g.bg, color: g.fg, scale: reduce ? undefined : scale, top: `${i * 6}px` }}
      >
        {/* the picture */}
        <div className="relative h-[38%] shrink-0 overflow-hidden lg:h-auto lg:w-[52%]">
          <motion.div className="absolute inset-[-8%_0]" style={{ y: reduce ? undefined : photoY }}>
            <Footage slot={d.slot} still={!live} mounted sizes="(min-width:1024px) 50vw, 100vw" />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
          {d.peak && <div className="pointer-events-none absolute inset-0 bg-[var(--ah-pink-hot)]/25 mix-blend-soft-light" />}
          <span className="absolute left-4 top-3 font-display text-[clamp(4.5rem,13vw,10rem)] leading-[0.8] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.85)] sm:left-6 sm:top-5">
            {d.day}
          </span>
          <span className="absolute bottom-3 right-4 rotate-[-3deg] font-hand text-[clamp(1.15rem,2.6vw,1.6rem)] text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.6)] sm:bottom-5 sm:right-6">{d.scribble}</span>
          {d.peak && (
            <div className="absolute right-5 top-5 sm:right-8 sm:top-8">
              <Moon className="h-12 w-12 sm:h-16 sm:w-16" />
            </div>
          )}
        </div>

        {/* the day */}
        <div className="relative flex min-h-0 flex-1 flex-col px-5 pb-5 pt-4 sm:px-8 sm:pb-8 sm:pt-7 lg:px-10 lg:pt-10">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[9px] font-semibold tracked sm:text-[10px]" style={{ color: g.accent }}>
              {d.tag}
            </p>
            {/* where in the week: a dot a day, this one lit */}
            <span aria-hidden className="flex gap-1">
              {Array.from({ length: total }, (_, k) => (
                <span key={k} className="h-1.5 rounded-full transition-all" style={{ width: k === i ? 14 : 6, background: k === i ? g.accent : g.rule }} />
              ))}
            </span>
          </div>

          <p className="mt-3 text-[10px] font-semibold tracked sm:mt-4 sm:text-[11px]" style={{ color: g.muted }}>
            DAY {d.day} · {d.date}
            {ord(d.date)} · {d.where}
          </p>
          <h3
            className={`mt-1.5 font-display uppercase leading-[0.88] tracking-[0.005em] ${d.peak ? "ah-neon text-[clamp(2.1rem,6.4vw,4.4rem)]" : "text-[clamp(2.1rem,6.4vw,4.6rem)]"}`}
            style={d.peak ? { ["--glow" as string]: "var(--ah-pink-hot)" } : undefined}
          >
            {d.title}
          </h3>

          <ol className="mt-4 min-h-0 flex-1 overflow-hidden sm:mt-6">
            {d.beats.map((b) => (
              <li key={b.when} className="grid grid-cols-[5.4rem_1fr] items-baseline gap-3 border-t py-2.5 sm:grid-cols-[7rem_1fr] sm:py-3.5" style={{ borderColor: g.rule }}>
                <span className="text-[9px] font-semibold tracked sm:text-[10px]" style={{ color: g.accent }}>
                  {b.when}
                </span>
                <span className="font-serif text-[clamp(1.05rem,2.3vw,1.45rem)] leading-[1.15]">{b.what}</span>
              </li>
            ))}
          </ol>

          <div className="mt-3 flex flex-wrap items-center gap-2 border-t pt-3 text-[10px] font-semibold tracked sm:gap-3 sm:pt-4" style={{ borderColor: g.rule }}>
            <span style={{ color: g.muted }}>SLEEP</span>
            <span>{d.stay.toUpperCase()}</span>
            {d.move && (
              <span className="ml-auto inline-flex items-center gap-2 rounded-full px-3 py-1.5" style={{ background: g.accent, color: "#fff" }}>
                <span aria-hidden className="text-[12px] leading-none">{MOVE_ICON[d.move.mode]}</span>
                MOVE · <span className="normal-case tracking-normal">{d.move.how}</span>
              </span>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* the section                                                         */
/* ------------------------------------------------------------------ */

export function Itinerary() {
  const reduce = useCalm();
  const deck = useRef<HTMLDivElement>(null);
  const days = itinerary.days as readonly ItineraryDay[];
  const total = days.length;
  const [live, setLive] = useState(0);
  const { scrollYProgress: p } = useScroll({ target: deck, offset: ["start start", "end end"] });
  useMotionValueEvent(p, "change", (v) => setLive(Math.min(total - 1, Math.max(0, Math.round(v * (total - 1))))));

  const jump = (day: string) => document.getElementById(`day-${day}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });

  return (
    <section id="week" className="relative bg-[var(--ah-night)] text-white">
      {/* ── the fifteen-second version ── */}
      <div className="relative overflow-hidden px-5 pb-10 pt-24 sm:px-8 sm:pt-32 lg:px-14">
        <div aria-hidden className="pointer-events-none absolute -left-[25%] top-0 h-[80vmax] w-[80vmax] rounded-full" style={{ background: "radial-gradient(circle, rgba(255,79,135,0.22) 0%, rgba(255,79,135,0.05) 45%, rgba(7,4,10,0) 70%)" }} />
        <div className="grain pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionLabel index={ahIndex("week")} label={itinerary.kicker} color="#ffffff" />
            <span className="inline-flex -rotate-2 items-center border-2 border-[var(--ah-pink)] px-3 py-1 text-[10px] font-semibold tracked text-[var(--ah-pink)]">
              {week.confirmed ? `${itinerary.days[0].date}${ord(itinerary.days[0].date)} → ${itinerary.days[itinerary.days.length - 1].date}${ord(itinerary.days[itinerary.days.length - 1].date)}` : "DRAFT ROUTE"}
            </span>
          </div>

          <div className="mt-8 font-display uppercase leading-[0.84]">
            <MaskLines as="h2" lines={[itinerary.title[0]]} className="block text-[clamp(3.6rem,15vw,12rem)] text-white" />
            <MaskLines as="p" lines={[itinerary.title[1]]} className="block text-[clamp(3.6rem,15vw,12rem)] text-transparent [-webkit-text-stroke:2px_var(--ah-pink)]" />
          </div>
          <Focus delay={0.2}>
            <p className="mt-5 font-serif text-[clamp(1.25rem,3vw,2rem)] italic leading-tight text-[var(--ah-pink-soft)]">{itinerary.sub}</p>
          </Focus>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14">
            <div className="overflow-hidden rounded-[14px] bg-white p-3 text-[var(--ah-ink)] sm:p-4">
              <RouteMap />
            </div>
            <div>
              <dl className="grid grid-cols-4 gap-2 sm:gap-4">
                {itinerary.stats.map((s, i) => (
                  <motion.div
                    key={s.k}
                    className="border-t-2 border-[var(--ah-pink)] pt-3"
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
                  >
                    <dd className="font-display text-[clamp(2rem,6vw,3.6rem)] leading-none">{s.n}</dd>
                    <dt className="mt-1 text-[8px] font-semibold tracked text-white/55 sm:text-[10px]">{s.k}</dt>
                  </motion.div>
                ))}
              </dl>

              {/* seven tiles: the whole trip, tap to jump */}
              <ol className="mt-8 grid grid-cols-4 gap-1.5 sm:gap-2" aria-label="Jump to a day">
                {days.map((d, i) => {
                  const g = GROUNDS[d.ground];
                  return (
                    <motion.li
                      key={d.day}
                      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.5, delay: 0.1 + i * 0.05, ease: EASE }}
                    >
                      <button
                        type="button"
                        onClick={() => jump(d.day)}
                        className="group relative flex h-full min-h-[78px] w-full touch-manipulation flex-col items-start overflow-hidden rounded-[10px] p-2.5 text-left ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-1 sm:min-h-[92px] sm:p-3"
                        style={{ background: g.bg, color: g.fg }}
                      >
                        <span className="font-display text-[1.35rem] leading-none sm:text-[1.6rem]">
                          {d.date}
                          <span className="ml-0.5 align-top text-[0.55em]">{ord(d.date)}</span>
                        </span>
                        <span className="mt-auto text-[8px] font-semibold leading-[1.3] tracked sm:text-[9px]" style={{ color: g.muted }}>
                          {d.short}
                        </span>
                        {d.move && !d.peak && <span aria-hidden className="absolute right-2 top-2 text-[11px] leading-none" style={{ color: g.accent }}>{MOVE_ICON[d.move.mode]}</span>}
                        {d.peak && <span aria-hidden className="absolute right-2 top-2 h-3 w-3 rounded-full bg-white shadow-[0_0_10px_3px_rgba(255,46,138,0.8)]" />}
                      </button>
                    </motion.li>
                  );
                })}
              </ol>
              <p className="mt-3 text-[10px] tracked text-white/45">TAP A DAY · OR SCROLL THE DECK ↓</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── the deck ── */}
      <div ref={deck} className="relative">
        {days.map((d, i) => (
          <DayCard key={d.day} d={d} i={i} total={total} progress={p} live={i === live} />
        ))}
      </div>

      <div className="px-5 pb-20 pt-6 sm:px-8 lg:px-14">
        <p className="mx-auto max-w-[1200px] font-hand text-[1.3rem] leading-tight text-white/55">{week.pending}</p>
      </div>
    </section>
  );
}
