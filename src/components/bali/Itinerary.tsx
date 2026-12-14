"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { baliIndex, chapters, itinerary, type ChapterId } from "@/content/bali";
import { SectionLabel } from "../Bits";
import { Footage, MaskLines, useCalm } from "../bir/Scenery";

const EASE = [0.22, 1, 0.36, 1] as const;
const tone = (id: ChapterId) => chapters.find((c) => c.id === id)!.tone;
const place = (id: ChapterId) => chapters.find((c) => c.id === id)!.place;

/**
 * 03 · DAY BY DAY. An accordion timeline: eight rows on a spine coloured by
 * chapter, one open at a time (or all, with the toggle). On desktop the open
 * day's frame sits in a sticky column beside the list and crossfades as you
 * switch; on phones the frame opens inside the day.
 *
 * Every row is a real <button> with aria-expanded / aria-controls, so it works
 * from the keyboard and reads properly to a screen reader.
 */
export function Itinerary() {
  const reduce = useCalm();
  const [open, setOpen] = useState<Set<number>>(new Set([0]));
  const [focus, setFocus] = useState(0);
  const all = open.size === itinerary.days.length;

  const toggle = (i: number) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else {
        if (!all) next.clear();
        next.add(i);
      }
      return next;
    });
    setFocus(i);
  };

  const shown = itinerary.days[focus];

  return (
    <section id="itinerary" className="relative overflow-hidden bg-[var(--bl-ink)] px-5 py-24 sm:px-8 sm:py-32 lg:px-14">
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1280px]">
        <SectionLabel index={baliIndex("itinerary")} label={itinerary.label} color="#fbf4ea" />

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          {/* the sticky column */}
          <div>
            <div className="lg:sticky lg:top-[10svh]">
              <MaskLines lines={itinerary.title} className="font-display text-[clamp(2.8rem,7vw,5.6rem)] uppercase leading-[0.9] text-[var(--bl-bone)]" />
              <p className="mt-5 max-w-[40ch] text-[1rem] leading-[1.6] text-[var(--bl-bone)]/65">{itinerary.sub}</p>

              {/* chapter legend: also a quick jump */}
              <div className="mt-7 flex flex-wrap gap-2">
                {chapters.map((c) => {
                  const first = itinerary.days.findIndex((d) => d.chapter === c.id);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggle(first)}
                      className="inline-flex min-h-[40px] touch-manipulation items-center gap-2 rounded-full border border-white/15 px-4 text-[10px] font-semibold tracked text-white/80 transition-colors hover:border-white/40 hover:text-white"
                    >
                      <span className="h-2 w-2 rounded-full" style={{ background: c.tone }} />
                      {c.place} · {c.nights}N
                    </button>
                  );
                })}
              </div>

              <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-[4px] lg:block">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={shown.day}
                    className="absolute inset-0"
                    initial={reduce ? false : { opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: EASE }}
                  >
                    <Footage slot={shown.slot} sizes="40vw" />
                  </motion.div>
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-5 font-display text-[clamp(3rem,6vw,5rem)] leading-[0.8] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.9)]">{shown.day}</span>
                <span className="absolute bottom-5 right-5 text-[10px] font-semibold tracked" style={{ color: tone(shown.chapter) }}>
                  {shown.date} · {shown.where}
                </span>
              </div>
            </div>
          </div>

          {/* the days */}
          <div>
            <div className="mb-4 flex justify-end">
              <button
                type="button"
                onClick={() => setOpen(all ? new Set([focus]) : new Set(itinerary.days.map((_, i) => i)))}
                className="min-h-[40px] touch-manipulation text-[10px] font-semibold tracked text-white/60 underline decoration-white/25 underline-offset-[6px] hover:text-white"
              >
                {all ? "CLOSE ALL" : "OPEN ALL 8 DAYS"}
              </button>
            </div>
            <ol className="relative">
              {/* the spine */}
              <span aria-hidden className="absolute bottom-6 left-[15px] top-6 w-px bg-white/12" />
              {itinerary.days.map((d, i) => {
                const isOpen = open.has(i);
                const t = tone(d.chapter);
                const chapterStart = i === 0 || itinerary.days[i - 1].chapter !== d.chapter;
                return (
                  <li key={d.day} className="relative">
                    {chapterStart && (
                      <p className={`mb-2 pl-12 text-[9px] font-semibold tracked ${i === 0 ? "" : "mt-6"}`} style={{ color: t }}>
                        {place(d.chapter)}
                      </p>
                    )}
                    <div className={`rounded-[6px] transition-colors duration-500 ${isOpen ? "bg-white/[0.04]" : ""}`}>
                      <h3>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`bl-day-${d.day}`}
                          onClick={() => toggle(i)}
                          className="group flex w-full touch-manipulation items-center gap-4 py-4 pr-3 text-left sm:gap-5"
                        >
                          <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 text-[11px] font-bold tabular-nums transition-colors" style={{ borderColor: t, background: isOpen ? t : "var(--bl-ink)", color: isOpen ? "#0c0a0b" : t }}>
                            {d.day}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[10px] font-semibold tracked text-white/50">
                              DAY {d.day} · {d.date}
                            </span>
                            <span className="mt-1 block font-display text-[clamp(1.25rem,3vw,1.9rem)] uppercase leading-[1] text-white transition-colors group-hover:text-[var(--hov)]" style={{ ["--hov" as string]: t }}>
                              {d.title}
                            </span>
                          </span>
                          <span aria-hidden className="relative h-4 w-4 shrink-0">
                            <span className="absolute left-0 top-1/2 h-[2px] w-4 -translate-y-1/2 bg-white/70" />
                            <span className={`absolute left-1/2 top-0 h-4 w-[2px] -translate-x-1/2 bg-white/70 transition-transform duration-300 ${isOpen ? "scale-y-0" : ""}`} />
                          </span>
                        </button>
                      </h3>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`bl-day-${d.day}`}
                            role="region"
                            aria-label={`Day ${d.day}: ${d.title}`}
                            className="overflow-hidden"
                            initial={reduce ? { height: "auto" } : { height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={reduce ? { height: 0 } : { height: 0, opacity: 0 }}
                            transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                          >
                            <div className="pb-6 pl-12 pr-3 sm:pl-[3.25rem]">
                              <p className="text-[10px] font-semibold tracked" style={{ color: t }}>
                                {d.where}
                              </p>
                              <p className="mt-2 max-w-[56ch] text-[1rem] leading-[1.65] text-white/75">{d.body}</p>
                              {"caveat" in d && d.caveat && <p className="mt-3 font-hand text-[1.2rem] leading-none text-[var(--bl-sunset)]">* {d.caveat.toLowerCase()}</p>}
                              <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-[4px] lg:hidden">
                                <Footage slot={d.slot} sizes="100vw" />
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
