"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { Chapter } from "@/content/afterhours";
import { Footage, Stars, useCalm } from "../bir/Scenery";

/**
 * THE FOUR DOORS — how you cross from one world into the next.
 *
 * Every door is a WORLD TRANSITION, not a title card: it begins inside the
 * world you are leaving and ends inside the one you are entering, and the
 * camera moves through something to get there. Each is used exactly once.
 *
 *   01 PHUKET    THROUGH THE LETTERS  black → the island seen only through
 *                                     P-H-U-K-E-T → you fly through the letters
 *   02 PHI PHI   LEAVE THE PARTY      Phuket's pool party shrinks to a postcard
 *                                     and drifts away; the camera drops onto Phi Phi
 *   03 KRABI     THROUGH THE CLIFFS   two rock walls part and rush past, mist
 *                                     tears open, the Railay aerial pulls into focus
 *   04 MOON      LIGHTS OUT           Krabi's sunset sinks, the stars come out, a
 *                                     moon rises, a strobe — and the neon is on
 *
 * Sticky screens driven by scroll position: nothing is hijacked and nothing
 * moves sideways. Every one has a flat version for reduced motion.
 *
 * Colour is brand only — pink and white over the footage.
 */

/** The `01 / 04 · GOLDEN HOUR · PLACE` line every door ends on. */
function Slate({ c, className = "" }: { c: Chapter; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-semibold tracked text-white sm:text-[11px] ${className}`}>
      <span className="font-display text-[15px] tracking-normal text-[var(--ah-pink)]">{c.n} / 04</span>
      <span className="h-px w-6 bg-current opacity-50 sm:w-8" aria-hidden />
      {c.light}
      <span className="h-px w-6 bg-current opacity-50 sm:w-8" aria-hidden />
      {c.place}
    </p>
  );
}

/** The flat version every door falls back to under reduced motion. */
function StillDoor({ c, children }: { c: Chapter; children: React.ReactNode }) {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden px-5 pb-24 sm:px-8 sm:pb-16 lg:px-14">
      <Footage slot={c.opener} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="relative">
        <Slate c={c} />
        {children}
      </div>
    </section>
  );
}

/** The title block at the foot of a door, after the crossing. */
function Arrival({ c, o, y, children }: { c: Chapter; o: MotionValue<number>; y?: MotionValue<number>; children: React.ReactNode }) {
  return (
    <motion.div className="absolute inset-x-0 bottom-0 z-20 px-5 pb-24 sm:px-8 sm:pb-16 lg:px-14" style={{ opacity: o, y }}>
      <Slate c={c} />
      {children}
      <p className="mt-3 text-[11px] font-semibold tracked text-white/85">{c.mood}</p>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* 01 · through the letters                                            */
/* ------------------------------------------------------------------ */

export function LettersDoor({ c }: { c: Chapter }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const bridgeO = useTransform(p, [0, 0.06, 0.16, 0.22], [0, 1, 1, 0]);
  const bridgeY = useTransform(p, [0, 0.22], [30, -30]);
  const lettersIn = useTransform(p, [0.2, 0.32], [0, 1]);
  const lettersS = useTransform(p, [0.2, 0.36, 0.86], [0.86, 1, 34]);
  const black = useTransform(p, [0.66, 0.84], [1, 0]);
  const worldS = useTransform(p, [0.3, 1], [1.25, 1]);
  const pinkWash = useTransform(p, [0.7, 0.88], [0.45, 0]);
  const arrive = useTransform(p, [0.84, 0.96], [0, 1]);
  const arriveY = useTransform(p, [0.84, 0.96], [40, 0]);

  if (reduce) {
    return (
      <StillDoor c={c}>
        <h2 className="mt-4 font-display text-[clamp(4.5rem,22vw,18rem)] leading-[0.8] text-white">{c.title[0]}</h2>
      </StillDoor>
    );
  }

  return (
    <section ref={ref} aria-label={`Chapter ${c.n}: ${c.name}`} className="relative h-[300svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-black">
        {/* the island, waiting behind the black */}
        <motion.div className="absolute inset-0" style={{ opacity: lettersIn, scale: worldS }}>
          <Footage slot={c.opener} />
        </motion.div>
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-[var(--ah-pink)] mix-blend-soft-light" style={{ opacity: pinkWash }} />

        {/* the knockout: white letters on black, multiplied over the footage — the island shows only through the letters */}
        <motion.div aria-hidden className="absolute inset-0 flex items-center justify-center bg-black mix-blend-multiply" style={{ opacity: black }}>
          <motion.span
            className="block whitespace-nowrap font-display text-[clamp(6rem,30vw,30rem)] leading-none tracking-[-0.01em] text-white"
            style={{ scale: lettersS, opacity: lettersIn, transformOrigin: "47% 52%" }}
          >
            {c.title[0]}
          </motion.span>
        </motion.div>

        <motion.div className="absolute inset-x-5 top-1/2 -translate-y-1/2 text-center" style={{ opacity: bridgeO, y: bridgeY }}>
          <p className="text-[10px] font-semibold tracked text-[var(--ah-pink)] sm:text-[11px]">
            CHAPTER {c.n} · {c.light}
          </p>
          <p className="mt-4 font-serif text-[clamp(2rem,6vw,4.6rem)] italic leading-none text-white">{c.bridge}</p>
        </motion.div>

        <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(to top, rgba(13,7,9,0.8) 0%, rgba(13,7,9,0) 45%)" }} />
        <div className="grain pointer-events-none absolute inset-0" />

        <Arrival c={c} o={arrive} y={arriveY}>
          <h2 className="mt-3 font-display text-[clamp(4.5rem,22vw,18rem)] leading-[0.8] tracking-[-0.01em] text-white">{c.title[0]}</h2>
        </Arrival>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 02 · leave the party                                                */
/* ------------------------------------------------------------------ */

export function PostcardDoor({ c, leaving }: { c: Chapter; leaving: Chapter }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // the world you're leaving: full screen → a postcard → gone
  const cardS = useTransform(p, [0.1, 0.45], [1, 0.34]);
  const cardR = useTransform(p, [0.1, 0.45, 0.7], [0, -7, -16]);
  const cardY = useTransform(p, [0.1, 0.45, 0.72], ["0vh", "-6vh", "-120vh"]);
  const cardX = useTransform(p, [0.45, 0.72], ["0vw", "-18vw"]);
  const frame = useTransform(p, [0.1, 0.3], [0, 18]);
  const frameShadow = useTransform(frame, (f) => `0 0 0 ${f}px #fff, 0 40px 80px -20px rgba(0,0,0,0.5)`);
  const bridgeO = useTransform(p, [0, 0.05, 0.22, 0.32], [1, 1, 1, 0]);

  // the world you're entering: dropping down onto it from height
  const worldS = useTransform(p, [0.08, 0.8], [1.6, 1]);
  const worldO = useTransform(p, [0.06, 0.2], [0, 1]);
  const arrive = useTransform(p, [0.66, 0.84], [0, 1]);
  const arriveY = useTransform(p, [0.66, 0.84], [60, 0]);
  const titleBlur = useTransform(p, [0.66, 0.84], ["blur(14px)", "blur(0px)"]);

  if (reduce) {
    return (
      <StillDoor c={c}>
        <h2 className="mt-4 font-serif text-[clamp(4.5rem,20vw,16rem)] italic leading-[0.8] text-white">{c.title.join(" ")}</h2>
      </StillDoor>
    );
  }

  return (
    <section ref={ref} aria-label={`Chapter ${c.n}: ${c.name}`} className="relative h-[260svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[var(--ah-pink)]">
        <motion.div className="absolute inset-0" style={{ scale: worldS, opacity: worldO }}>
          <Footage slot={c.opener} />
        </motion.div>
        <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(to top, rgba(13,7,9,0.7) 0%, rgba(13,7,9,0) 50%)" }} />

        {/* Phuket, shrinking into a postcard and drifting off */}
        <motion.div className="absolute inset-0 z-10 overflow-hidden" style={{ scale: cardS, rotate: cardR, y: cardY, x: cardX, boxShadow: frameShadow }}>
          <Footage slot={leaving.frames[0]} mounted />
          <div className="absolute inset-0 bg-[var(--ah-pink)]/25" />
          <span className="absolute bottom-[6%] left-[6%] font-hand text-[clamp(2rem,6vw,4rem)] text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.5)]">
            wish you were here · {leaving.name.toLowerCase()}
          </span>
        </motion.div>

        <motion.p
          className="absolute inset-x-5 top-[16%] z-20 text-center font-serif text-[clamp(2rem,6vw,4.6rem)] italic leading-none text-white [text-shadow:0_4px_30px_rgba(0,0,0,0.35)]"
          style={{ opacity: bridgeO }}
        >
          {c.bridge}
        </motion.p>

        <Arrival c={c} o={arrive} y={arriveY}>
          <motion.h2 className="mt-3 font-serif text-[clamp(5rem,24vw,20rem)] italic leading-[0.78] tracking-[-0.03em] text-white [text-shadow:0_8px_60px_rgba(0,0,0,0.35)]" style={{ filter: titleBlur }}>
            {c.title.join(" ")}
          </motion.h2>
        </Arrival>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 03 · through the cliffs                                             */
/* ------------------------------------------------------------------ */

/** A rock wall, its inner edge ragged, lit pink along the rim. Mirrored for the right. */
const CLIFF = "M0 0 H86 L90 6 L84 13 L92 21 L87 30 L95 39 L89 47 L97 56 L90 64 L94 73 L88 81 L93 90 L87 100 H0 Z";

function Wall({ side, x, s }: { side: "l" | "r"; x: MotionValue<string>; s: MotionValue<number> }) {
  return (
    <motion.div
      aria-hidden
      className={`absolute inset-y-[-10%] w-[60%] ${side === "l" ? "left-0" : "right-0"}`}
      style={{ x, scale: s, transformOrigin: side === "l" ? "100% 50%" : "0% 50%" }}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full" style={{ transform: side === "r" ? "scaleX(-1)" : undefined }}>
        <defs>
          <linearGradient id={`rock-${side}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#07040a" />
            <stop offset="0.7" stopColor="#2b0f1c" />
            <stop offset="0.93" stopColor="#5a1a34" />
            <stop offset="1" stopColor="#ff4f87" />
          </linearGradient>
        </defs>
        <path d={CLIFF} fill={`url(#rock-${side})`} />
        <path d="M68 0 L73 40 L66 100" stroke="#ffb3cc" strokeOpacity="0.1" strokeWidth="0.6" fill="none" />
        <path d="M48 0 L54 55 L47 100" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="0.5" fill="none" />
      </svg>
    </motion.div>
  );
}

export function CliffDoor({ c }: { c: Chapter }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const left = useTransform(p, [0.16, 0.66], ["0%", "-110%"]);
  const right = useTransform(p, [0.16, 0.66], ["0%", "110%"]);
  const wallS = useTransform(p, [0.16, 0.66], [1, 2.2]);
  const mistS = useTransform(p, [0.2, 0.75], [1, 3]);
  const mistO = useTransform(p, [0.1, 0.3, 0.75], [0, 0.9, 0]);
  const worldS = useTransform(p, [0.14, 1], [1.7, 1]);
  const bridgeO = useTransform(p, [0, 0.18, 0.3], [1, 1, 0]);
  const bridgeS = useTransform(p, [0, 0.3], [1, 1.3]);
  const arrive = useTransform(p, [0.62, 0.8], [0, 1]);
  const titleS = useTransform(p, [0.62, 0.9], [1.3, 1]);

  if (reduce) {
    return (
      <StillDoor c={c}>
        <h2 className="mt-4 font-display text-[clamp(5rem,24vw,20rem)] leading-[0.8] text-white">{c.title[0]}</h2>
      </StillDoor>
    );
  }

  return (
    <section ref={ref} aria-label={`Chapter ${c.n}: ${c.name}`} className="relative h-[250svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[var(--ah-dusk)]">
        <motion.div className="absolute inset-0" style={{ scale: worldS }}>
          <Footage slot={c.opener} />
        </motion.div>
        <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(to top, rgba(43,15,28,0.9) 0%, rgba(43,15,28,0.2) 45%, rgba(43,15,28,0.1) 100%)" }} />

        <motion.div aria-hidden className="ah-mist pointer-events-none absolute inset-0" style={{ scale: mistS, opacity: mistO }} />
        <Wall side="l" x={left} s={wallS} />
        <Wall side="r" x={right} s={wallS} />
        <div className="grain pointer-events-none absolute inset-0" />

        <motion.div className="absolute inset-x-5 top-1/2 z-10 -translate-y-1/2 text-center" style={{ opacity: bridgeO, scale: bridgeS }}>
          <p className="text-[10px] font-semibold tracked text-[var(--ah-pink)] sm:text-[11px]">
            CHAPTER {c.n} · {c.light}
          </p>
          <p className="mt-4 font-serif text-[clamp(1.9rem,5.6vw,4.4rem)] italic leading-none text-white">{c.bridge}</p>
        </motion.div>

        <Arrival c={c} o={arrive}>
          <motion.h2
            className="mt-3 origin-bottom-left font-display text-[clamp(5rem,26vw,22rem)] leading-[0.78] tracking-[-0.01em] text-white [text-shadow:0_0_80px_rgba(255,79,135,0.45)]"
            style={{ scale: titleS }}
          >
            {c.title[0]}
          </motion.h2>
        </Arrival>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 04 · lights out                                                     */
/* ------------------------------------------------------------------ */

/** The moon: a lit disc, soft maria, and a pink halo that breathes. */
export function Moon({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`relative ${className}`}>
      <div className="ah-halo absolute -inset-[60%] rounded-full" style={{ background: "radial-gradient(circle, rgba(255,246,238,0.4) 0%, rgba(255,79,135,0.2) 35%, rgba(7,4,10,0) 68%)" }} />
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(18% 14% at 34% 38%, rgba(214,190,196,0.5), transparent 70%), radial-gradient(22% 18% at 62% 62%, rgba(214,190,196,0.4), transparent 70%), radial-gradient(10% 9% at 66% 30%, rgba(214,190,196,0.35), transparent 70%), radial-gradient(circle at 42% 38%, #ffffff 0%, #fff6ee 45%, #f1dcdf 100%)",
          boxShadow: "0 0 60px 10px rgba(255,246,238,0.35), 0 0 160px 40px rgba(255,79,135,0.28)",
        }}
      />
    </div>
  );
}

/** The title as neon tubes — white-hot cores, pink glow. Remounted when it lights, so it flickers on again each time. */
export function NeonTitle({ lines, lit, className = "" }: { lines: readonly string[]; lit: boolean; className?: string }) {
  const glows = ["#ffffff", "var(--ah-pink-hot)"];
  return (
    <h2 className={`font-display uppercase leading-[0.84] tracking-[0.01em] ${className}`}>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((l, i) => (
        <span key={`${l}-${lit}`} aria-hidden className={`block ${lit ? "ah-neon ah-flicker" : "text-white/[0.06]"}`} style={{ ["--glow" as string]: glows[i % 2], animationDelay: lit ? `${i * 0.35}s` : undefined }}>
          {l}
        </span>
      ))}
    </h2>
  );
}

export function MoonDoor({ c }: { c: Chapter }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const [lit, setLit] = useState(false);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(p, "change", (v) => {
    if (v > 0.52 && !lit) setLit(true);
    else if (v < 0.44 && lit) setLit(false);
  });

  // the last daylight of the trip, sinking
  const duskY = useTransform(p, [0.04, 0.4], ["0%", "18%"]);
  const night = useTransform(p, [0.06, 0.38], [0, 1]);
  const stars = useTransform(p, [0.22, 0.42], [0, 1]);
  const moonY = useTransform(p, [0.12, 0.5, 1], ["75vh", "0vh", "-8vh"]);
  const moonS = useTransform(p, [0.12, 0.5, 1], [0.6, 1, 0.8]);
  const bridgeO = useTransform(p, [0, 0.12, 0.26], [1, 1, 0]);
  // the strobe: one white hit as the lights go out and the neon comes on
  const flash = useTransform(p, [0.5, 0.525, 0.56], [0, 0.85, 0]);
  const partyO = useTransform(p, [0.56, 0.84], [0, 0.6]);
  const metaO = useTransform(p, [0.6, 0.74], [0, 1]);

  if (reduce) {
    return (
      <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[var(--ah-night)] px-5 py-24 text-center">
        <Moon className="h-[30vmin] w-[30vmin]" />
        <NeonTitle lines={c.title} lit className="mt-10 text-[clamp(3.4rem,13vw,11rem)]" />
        <p className="mt-5 text-[11px] font-semibold tracked text-[var(--ah-pink)]">{c.place}</p>
      </section>
    );
  }

  return (
    <section ref={ref} aria-label={`Chapter ${c.n}: ${c.name}`} className="relative h-[280svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[var(--ah-night)]">
        {c.dusk && (
          <motion.div className="absolute inset-[-10%_0]" style={{ y: duskY }}>
            <Footage slot={c.dusk} />
          </motion.div>
        )}
        <motion.div className="absolute inset-0" style={{ opacity: night, background: "linear-gradient(to bottom, #07040a 0%, #07040a 55%, #2b0f1c 100%)" }} />
        <Stars opacity={stars} />

        {/* the beach, coming up under pink light */}
        <motion.div className="absolute inset-0" style={{ opacity: partyO }}>
          <Footage slot={c.opener} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(7,4,10,0.85) 0%, rgba(255,46,138,0.25) 50%, rgba(7,4,10,0.95) 100%)" }} />
        </motion.div>

        <motion.p className="absolute inset-x-5 top-[24%] text-center font-serif text-[clamp(1.9rem,5.6vw,4.4rem)] italic leading-[1] text-white [text-shadow:0_4px_30px_rgba(0,0,0,0.4)]" style={{ opacity: bridgeO }}>
          {c.bridge}
        </motion.p>

        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <motion.div style={{ y: moonY, scale: moonS }}>
            <Moon className="h-[34vmin] w-[34vmin] max-h-[280px] max-w-[280px]" />
          </motion.div>
          <NeonTitle lines={c.title} lit={lit} className="mt-8 text-[clamp(3.2rem,13vw,11.5rem)] sm:mt-10" />
          <motion.div style={{ opacity: metaO }} className="mt-5 flex flex-col items-center gap-2">
            <span className="text-[11px] font-semibold tracked text-[var(--ah-pink)]">{c.place}</span>
            <span className="text-[10px] tracked text-white/55">
              {c.n} / 04 · {c.light}
            </span>
          </motion.div>
        </div>

        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-white" style={{ opacity: flash }} />
        <div className="grain pointer-events-none absolute inset-0" />
      </div>
    </section>
  );
}
