"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { baliIndex, chapters, intro, trip } from "@/content/bali";
import { Note, SectionLabel } from "../Bits";
import { Focus, Footage, MaskLines, useCalm } from "../bir/Scenery";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* 01 · not your usual bali trip                                       */
/* ------------------------------------------------------------------ */

/**
 * The editorial opening. Words on the left, read line by line; on the right a
 * stack of three frames, each drifting at its own speed so the collage has
 * depth as you scroll past it. Under it, the four facts as a title card.
 */
export function Intro() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(p, [0, 1], [80, -80]);
  const y2 = useTransform(p, [0, 1], [160, -140]);
  const y3 = useTransform(p, [0, 1], [40, -200]);
  const m = <T,>(v: T) => (reduce ? undefined : v);
  const [a, b, c] = intro.frames;

  return (
    <section id="intro" ref={ref} className="relative overflow-hidden bg-[var(--bl-ink)] px-5 py-24 sm:px-8 sm:py-32 lg:px-14">
      <div aria-hidden className="pointer-events-none absolute -left-[15%] top-[10%] h-[60vmax] w-[60vmax] rounded-full" style={{ background: "radial-gradient(circle, rgba(255,79,135,0.16) 0%, rgba(255,122,61,0.06) 40%, transparent 70%)" }} />
      <div className="grain pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-[1280px]">
        <SectionLabel index={baliIndex("intro")} label={intro.label} color="#fbf4ea" />

        <div className="mt-10 grid gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <MaskLines lines={[intro.lead]} as="p" className="max-w-[22ch] font-serif text-[clamp(2.1rem,5.4vw,4.4rem)] leading-[1.02] tracking-[-0.02em] text-[var(--bl-bone)]" />
            <ul className="mt-10 space-y-1.5">
              {intro.lines.map((l, i) => (
                <motion.li
                  key={l}
                  className="flex items-baseline gap-4 font-display text-[clamp(1.35rem,3vw,2.2rem)] uppercase leading-[1.08] tracking-[0.01em]"
                  initial={reduce ? false : { opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
                >
                  <span className="font-sans text-[11px] font-semibold tracking-normal" style={{ color: [chapters[0].tone, "#ff7a3d", chapters[1].tone, chapters[2].tone][i] }}>
                    0{i + 1}
                  </span>
                  <span className="text-[var(--bl-bone)]">{l}</span>
                </motion.li>
              ))}
            </ul>
            <Focus delay={0.2}>
              <p className="mt-10 max-w-[48ch] text-[clamp(1rem,2vw,1.15rem)] leading-[1.65] text-[var(--bl-bone)]/70">{intro.body}</p>
            </Focus>
            <div className="mt-7">
              <Note className="text-[1.5rem] text-[var(--bl-pink)]" rotate={-3}>
                {intro.scribble}
              </Note>
            </div>
          </div>

          {/* the collage */}
          <div aria-hidden className="relative mx-auto aspect-[4/5] w-full max-w-[540px] lg:mt-6">
            <motion.div className="absolute left-0 top-0 w-[64%]" style={{ y: m(y1) }}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-[4px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
                <Footage slot={a} sizes="(min-width:1024px) 22vw, 60vw" />
              </div>
              <span className="mt-2 block font-hand text-[1.2rem] text-[var(--bl-bone)]/70">golden hour, every day</span>
            </motion.div>
            <motion.div className="absolute right-0 top-[18%] w-[48%]" style={{ y: m(y2) }}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] ring-4 ring-[var(--bl-ink)] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
                <Footage slot={b} still sizes="(min-width:1024px) 18vw, 45vw" />
              </div>
            </motion.div>
            <motion.div className="absolute bottom-[2%] left-[22%] w-[44%]" style={{ y: m(y3) }}>
              <div className="relative aspect-square overflow-hidden rounded-[4px] ring-4 ring-[var(--bl-ink)] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
                <Footage slot={c} still sizes="(min-width:1024px) 16vw, 40vw" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* the title card */}
        <dl className="mt-20 grid grid-cols-2 border-t border-[var(--bl-bone)]/15 sm:mt-28 lg:grid-cols-4">
          {intro.facts.map((f, i) => (
            <motion.div
              key={f.k}
              className="border-b border-[var(--bl-bone)]/15 py-6 odd:pr-4 even:border-l even:pl-5 sm:py-8 lg:pl-6 lg:odd:pr-0 lg:[&:not(:first-child)]:border-l lg:first:pl-0"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
            >
              <dt className="text-[10px] font-semibold tracked text-[var(--bl-bone)]/50">{f.k}</dt>
              <dd className="mt-2 font-display text-[clamp(1.7rem,4.4vw,3rem)] leading-none text-[var(--bl-bone)]">{f.v}</dd>
            </motion.div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[11px] tracked text-[var(--bl-bone)]/45">{trip.promise.toUpperCase()}</p>
          <a href={intro.cta.href} className="group inline-flex items-center gap-3 text-[12px] font-semibold tracked text-[var(--bl-bone)] underline decoration-[var(--bl-pink)] decoration-2 underline-offset-[8px] hover:text-[var(--bl-pink)]">
            {intro.cta.label}
            <span aria-hidden className="transition-transform group-hover:translate-y-1">
              ↓
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 02 · the journey at a glance                                        */
/* ------------------------------------------------------------------ */

/**
 * Six places, three chapters, one route. A line draws itself across (down, on a phone) as
 * you scroll, through the three stops, with the crossing written on each
 * join. Each world is a tall panel; on desktop the one under the pointer
 * widens and its clip plays, the others stay still.
 */
export function JourneyGlance() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const [hot, setHot] = useState<number | null>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const draw = useTransform(p, [0, 1], [0, 1]);

  return (
    <section id="journey" ref={ref} className="relative overflow-hidden bg-[var(--bl-night)] px-5 py-24 sm:px-8 sm:py-32 lg:px-14">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-6 select-none overflow-hidden whitespace-nowrap font-display text-[18vw] leading-none text-white/[0.03]">
        <span className="bl-marquee inline-block">
          {[...trip.route, ...trip.route].join(" · ")} ·&nbsp;
        </span>
      </div>
      <div className="relative mx-auto max-w-[1280px]">
        <SectionLabel index={baliIndex("journey")} label="THE JOURNEY AT A GLANCE" color="#fbf4ea" />
        <MaskLines lines={["ONE ISLAND.", "SIX PLACES."]} className="mt-8 font-display text-[clamp(2.8rem,8vw,6.6rem)] uppercase leading-[0.9] text-[var(--bl-bone)]" />
        <Focus delay={0.2}>
          <p className="mt-6 max-w-[46ch] font-serif text-[clamp(1.15rem,2.4vw,1.5rem)] italic text-[var(--bl-bone)]/75">{trip.promise}</p>
        </Focus>

        <div className="relative mt-14 sm:mt-20">
          {/* the route: across on desktop, down on phones */}
          <div aria-hidden className="absolute left-[20px] top-0 h-full w-[2px] bg-white/10 lg:left-0 lg:top-[11px] lg:h-[2px] lg:w-full">
            <motion.div
              className="h-full w-full origin-top bg-gradient-to-b lg:hidden from-[#ff4f87] via-[#2ec4c4] to-[#b9e27a]"
              style={reduce ? undefined : { scaleY: draw }}
            />
          </div>
          <motion.div
            aria-hidden
            className="absolute left-0 top-[11px] hidden h-[2px] w-full origin-left bg-gradient-to-r from-[#ff4f87] via-[#2ec4c4] to-[#b9e27a] lg:block"
            style={reduce ? undefined : { scaleX: draw }}
          />

          <ol className="relative flex flex-col gap-10 pl-12 lg:flex-row lg:gap-3 lg:pl-0">
            {chapters.map((c, i) => (
              <li
                key={c.id}
                className={`relative transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:min-w-0 ${hot === i ? "lg:flex-[1.55]" : "lg:flex-1"}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHot(i)}
                onPointerLeave={() => setHot(null)}
              >
                {/* the stop */}
                <span aria-hidden className="absolute -left-[39px] top-0 grid h-6 w-6 place-items-center rounded-full border-2 bg-[var(--bl-night)] lg:static lg:mb-6" style={{ borderColor: c.tone }}>
                  <span className="h-2 w-2 rounded-full" style={{ background: c.tone }} />
                </span>
                <motion.a
                  href={`#${c.id}`}
                  className="group relative isolate flex aspect-[4/5] flex-col overflow-hidden rounded-[4px] p-5 sm:aspect-[16/10] sm:p-7 lg:aspect-auto lg:h-[min(62svh,560px)]"
                  initial={reduce ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }}
                >
                  <div className="absolute inset-0 -z-10 transition-transform duration-[1200ms] group-hover:scale-105">
                    <Footage slot={c.opener} still={hot !== i} sizes="(min-width:1024px) 40vw, 100vw" />
                  </div>
                  <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/30 to-black/25" />
                  <span className="flex items-center justify-between text-[10px] font-semibold tracked text-white/80">
                    <span>CHAPTER {c.n}</span>
                    <span>{c.when}</span>
                  </span>
                  <span className="mt-auto max-w-[12ch] font-display text-[clamp(2rem,3.6vw,3rem)] leading-[0.92] text-white">{c.headline}</span>
                  <span className="mt-3 flex flex-wrap gap-1.5">
                    {c.places.map((pl) => (
                      <span key={pl} className="rounded-full border px-2.5 py-1 text-[9.5px] font-semibold tracked text-white" style={{ borderColor: c.tone }}>
                        {pl}
                      </span>
                    ))}
                  </span>
                  <span className="mt-3 flex items-center gap-3">
                    <span className="flex gap-1.5" aria-hidden>
                      {Array.from({ length: c.nights }).map((_, k) => (
                        <span key={k} className="h-2.5 w-2.5 rounded-full" style={{ background: c.tone }} />
                      ))}
                    </span>
                    <span className="text-[11px] font-semibold tracked" style={{ color: c.tone }}>
                      {c.nights} NIGHTS
                    </span>
                  </span>
                  <span className="mt-2 max-w-[34ch] text-[0.95rem] leading-snug text-white/75">{c.mood}</span>
                  <span aria-hidden className="absolute bottom-5 right-5 text-white/40 transition-all duration-500 group-hover:translate-y-1 group-hover:text-white sm:bottom-7 sm:right-7">
                    ↓
                  </span>
                </motion.a>
                {c.next && (
                  <p className="mt-3 text-[10px] tracked text-white/45">
                    → {c.next.to} · <span className="normal-case tracking-normal text-white/60">{c.next.how}</span>
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
