"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { Chapter } from "@/content/afterhours";
import { Footage, useCalm } from "../bir/Scenery";
import { Bubbles, Caustics, Drop, Droplets } from "./Water";

/**
 * THE FOUR DOORS — how you cross from one world into the next. Songkran
 * edition: every crossing is made of water, and each is used exactly once.
 *
 *   01 KRABI     THE FIRST DROP   one drop falls through the dark, hits, and
 *                                 its ripple opens into Krabi
 *   02 PHI PHI   GO UNDER         Krabi's sunset, then the surface rises over
 *                                 you: bubbles, light on the sand, and you come
 *                                 up in Phi Phi's clear water
 *   03 SAMUI     WISH YOU WERE    Phi Phi shrinks to a wet postcard and floats
 *                HERE             off; the camera drops onto Koh Samui
 *   04 SONGKRAN  THE SPLASH       Samui's calm, then drops start hitting the
 *                                 lens, more and more, a wall of water bursts
 *                                 up the screen, and you're in the street fight
 *
 * Sticky screens driven by scroll position: nothing is hijacked and nothing
 * moves sideways. Every one has a flat version for reduced motion.
 */

/** The `01 / 04 · FIRST DROP · 9 — 10 APR · PLACE` line every door ends on. */
function Slate({ c, className = "" }: { c: Chapter; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-semibold tracked text-white sm:text-[11px] ${className}`}>
      <span className="font-display text-[15px] tracking-normal text-[var(--ah-pink)]">{c.n} / 04</span>
      <span className="h-px w-6 bg-current opacity-50 sm:w-8" aria-hidden />
      {c.when}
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
      <p className="mt-3 text-[11px] font-semibold tracked text-white/85">
        {c.light} · {c.mood}
      </p>
    </motion.div>
  );
}

/** A title that looks wet: glossy, a highlight sliding across, drips hanging off. */
export function WetTitle({ text, pink = false, drips = [], className = "" }: { text: string; pink?: boolean; drips?: readonly { at: number; h: number; d: number }[]; className?: string }) {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className={`sk-wet ${pink ? "sk-wet-pink" : ""}`}>{text}</span>
      {drips.map((d, i) => (
        <span
          key={i}
          aria-hidden
          className="sk-drip"
          style={{ left: `${d.at}%`, color: pink ? "#ff4f87" : "#ffffff", ["--h" as string]: `${d.h}em`, ["--d" as string]: `${d.d}s`, animationDelay: `${i * 0.9}s` }}
        />
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* 01 · the first drop                                                 */
/* ------------------------------------------------------------------ */

export function DropDoor({ c }: { c: Chapter }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const bridgeO = useTransform(p, [0, 0.05, 0.18, 0.26], [0, 1, 1, 0]);
  const bridgeY = useTransform(p, [0, 0.26], [20, -40]);
  // the drop falls, stretches, and lands in the centre
  const dropY = useTransform(p, [0.12, 0.34], ["-62vh", "0vh"]);
  const dropSY = useTransform(p, [0.12, 0.3, 0.34], [0.8, 1.25, 0.6]);
  const dropO = useTransform(p, [0.12, 0.16, 0.33, 0.36], [0, 1, 1, 0]);
  // the impact: rings spread, the ripple opens a window into Krabi
  const ring = [useTransform(p, [0.34, 0.6], [0, 1]), useTransform(p, [0.38, 0.66], [0, 1]), useTransform(p, [0.42, 0.72], [0, 1])];
  const ringS = ring.map((r) => useTransform(r, [0, 1], [0.1, 3.4])); // eslint-disable-line react-hooks/rules-of-hooks
  const ringO = ring.map((r) => useTransform(r, [0, 0.2, 1], [0, 0.9, 0])); // eslint-disable-line react-hooks/rules-of-hooks
  const hole = useTransform(p, [0.34, 0.8], [0, 150]);
  const clip = useTransform(hole, (r) => `circle(${r}% at 50% 50%)`);
  const worldS = useTransform(p, [0.34, 1], [1.5, 1]);
  const wobble = useTransform(p, [0.34, 0.5, 0.66, 0.8], [1.06, 0.97, 1.02, 1]);
  const arrive = useTransform(p, [0.8, 0.94], [0, 1]);
  const arriveY = useTransform(p, [0.8, 0.94], [40, 0]);

  if (reduce) {
    return (
      <StillDoor c={c}>
        <h2 className="mt-4 font-display text-[clamp(4.5rem,22vw,18rem)] leading-[0.8] text-white">{c.title[0]}</h2>
      </StillDoor>
    );
  }

  return (
    <section ref={ref} aria-label={`Chapter ${c.n}: ${c.name}`} className="relative h-[300svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: "radial-gradient(80% 60% at 50% 55%, #0a4f66 0%, #051e29 55%, #0d0709 100%)" }}>
        {/* Krabi, seen through the widening ripple */}
        <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
          <motion.div className="absolute inset-0" style={{ scale: worldS }}>
            <motion.div className="absolute inset-0" style={{ scale: wobble }}>
              <Footage slot={c.opener} />
            </motion.div>
          </motion.div>
          <Droplets count={14} seed={11} opacity={0.75} />
        </motion.div>

        {/* the rings */}
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {ringS.map((s, i) => (
            <motion.span
              key={i}
              className="absolute h-[36vmin] w-[36vmin] rounded-full border-2 border-white/80"
              style={{ scale: s, opacity: ringO[i], boxShadow: "0 0 30px rgba(34,184,204,0.7), inset 0 0 24px rgba(34,184,204,0.5)" }}
            />
          ))}
        </div>

        {/* the drop */}
        <motion.div aria-hidden className="absolute left-1/2 top-1/2 -ml-[22px] -mt-[62px] w-[44px] sm:-ml-[30px] sm:w-[60px]" style={{ y: dropY, scaleY: dropSY, opacity: dropO, transformOrigin: "50% 100%" }}>
          <Drop className="h-auto w-full" />
        </motion.div>

        <motion.div className="absolute inset-x-5 top-[30%] text-center" style={{ opacity: bridgeO, y: bridgeY }}>
          <p className="text-[10px] font-semibold tracked text-[var(--ah-pink)] sm:text-[11px]">
            CHAPTER {c.n} · {c.light}
          </p>
          <p className="mt-4 font-serif text-[clamp(2rem,6vw,4.6rem)] italic leading-none text-white">{c.bridge}</p>
        </motion.div>

        <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(to top, rgba(13,7,9,0.85) 0%, rgba(13,7,9,0) 45%)" }} />
        <div className="grain pointer-events-none absolute inset-0" />

        <Arrival c={c} o={arrive} y={arriveY}>
          <h2 className="mt-3 font-display text-[clamp(4.5rem,22vw,18rem)] leading-[0.8] tracking-[-0.01em]">
            <WetTitle text={c.title[0]} drips={[{ at: 14, h: 0.32, d: 4.2 }, { at: 58, h: 0.5, d: 5.5 }, { at: 86, h: 0.24, d: 3.6 }]} />
          </h2>
        </Arrival>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 02 · go under                                                       */
/* ------------------------------------------------------------------ */

export function DiveDoor({ c, leaving }: { c: Chapter; leaving: Chapter }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const bridgeO = useTransform(p, [0, 0.05, 0.16, 0.24], [1, 1, 1, 0]);
  // the surface rises from the floor of the screen and covers you
  const surfaceY = useTransform(p, [0.08, 0.36], ["100%", "0%"]);
  const aboveBlur = useTransform(p, [0.2, 0.36], ["blur(0px)", "blur(10px)"]);
  const aboveO = useTransform(p, [0.36, 0.4], [1, 0]);
  // underwater: light, bubbles, the words
  const underO = useTransform(p, [0.3, 0.38, 0.6, 0.7], [0, 1, 1, 1]);
  const underTextO = useTransform(p, [0.38, 0.46, 0.56, 0.62], [0, 1, 1, 0]);
  const underTextS = useTransform(p, [0.38, 0.62], [0.9, 1.08]);
  // and up: the water drains off the top and Phi Phi is there
  const drainY = useTransform(p, [0.62, 0.84], ["0%", "-115%"]);
  const worldS = useTransform(p, [0.6, 1], [1.35, 1]);
  const worldBlur = useTransform(p, [0.62, 0.8], ["blur(12px)", "blur(0px)"]);
  const arrive = useTransform(p, [0.82, 0.95], [0, 1]);
  const arriveY = useTransform(p, [0.82, 0.95], [50, 0]);

  if (reduce) {
    return (
      <StillDoor c={c}>
        <h2 className="mt-4 font-serif text-[clamp(4.5rem,20vw,16rem)] italic leading-[0.8] text-white">{c.title.join(" ")}</h2>
      </StillDoor>
    );
  }

  return (
    <section ref={ref} aria-label={`Chapter ${c.n}: ${c.name}`} className="relative h-[300svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-black">
        {/* Phi Phi, waiting above the water */}
        <motion.div className="absolute inset-0" style={{ scale: worldS, filter: worldBlur }}>
          <Footage slot={c.opener} />
        </motion.div>
        <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(to top, rgba(13,7,9,0.75) 0%, rgba(13,7,9,0) 50%)" }} />

        {/* Krabi's last light, before you go under */}
        <motion.div className="absolute inset-0" style={{ filter: aboveBlur, opacity: aboveO }}>
          <Footage slot={leaving.frames[0]} mounted />
        </motion.div>

        {/* the water: rises, holds, drains up and away */}
        <motion.div className="absolute inset-0" style={{ y: drainY }}>
          <motion.div className="absolute inset-0" style={{ y: surfaceY }}>
            {/* the surface line, a wave catching the light */}
            <svg aria-hidden viewBox="0 0 900 60" preserveAspectRatio="none" className="sk-wave-a absolute -top-[38px] left-0 h-[40px] w-[200%]">
              <path d="M0 30 C 150 0 300 60 450 30 S 750 0 900 30 V 60 H 0 Z" fill="rgba(201,244,246,0.92)" />
            </svg>
            <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(201,244,246,0.94) 0%, rgba(34,184,204,0.92) 26%, #0a6f8d 62%, #053a4d 100%)" }} />
            <motion.div className="absolute inset-0" style={{ opacity: underO }}>
              <Caustics opacity={0.9} />
              {/* god rays from the surface */}
              <div aria-hidden className="absolute inset-0 opacity-60" style={{ background: "repeating-linear-gradient(100deg, rgba(255,255,255,0) 0 6%, rgba(255,255,255,0.18) 7%, rgba(255,255,255,0) 10%)", maskImage: "linear-gradient(to bottom, #000, transparent 75%)", WebkitMaskImage: "linear-gradient(to bottom, #000, transparent 75%)" }} />
              <Bubbles count={34} seed={9} />
            </motion.div>
            <motion.div className="absolute inset-x-5 top-1/2 -translate-y-1/2 text-center" style={{ opacity: underTextO, scale: underTextS }}>
              <p className="text-[10px] font-semibold tracked text-white/80 sm:text-[11px]">CHAPTER {c.n} · {c.light}</p>
              <p className="mt-4 font-serif text-[clamp(2.4rem,8vw,6.4rem)] italic leading-[0.95] text-white [text-shadow:0_6px_40px_rgba(5,58,77,0.5)]">
                water you can
                <br />
                see through.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.p className="absolute inset-x-5 top-[22%] text-center font-serif text-[clamp(2rem,6vw,4.6rem)] italic leading-none text-white [text-shadow:0_4px_30px_rgba(0,0,0,0.45)]" style={{ opacity: bridgeO }}>
          {c.bridge}
        </motion.p>

        <Droplets count={18} seed={21} opacity={arrive} />
        <div className="grain pointer-events-none absolute inset-0" />

        <Arrival c={c} o={arrive} y={arriveY}>
          <h2 className="mt-3 font-serif text-[clamp(5rem,24vw,20rem)] italic leading-[0.78] tracking-[-0.03em]">
            <WetTitle text={c.title.join(" ")} drips={[{ at: 22, h: 0.22, d: 4.8 }, { at: 70, h: 0.36, d: 5.6 }]} />
          </h2>
        </Arrival>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 03 · wish you were here                                             */
/* ------------------------------------------------------------------ */

export function PostcardDoor({ c, leaving }: { c: Chapter; leaving: Chapter }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // the world you're leaving: full screen → a wet postcard → floats away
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
        <h2 className="mt-4 font-display text-[clamp(4.5rem,20vw,16rem)] leading-[0.8] text-white">{c.title.join(" ")}</h2>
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

        <motion.div className="absolute inset-0 z-10 overflow-hidden" style={{ scale: cardS, rotate: cardR, y: cardY, x: cardX, boxShadow: frameShadow }}>
          <Footage slot={leaving.frames[0]} mounted />
          <div className="absolute inset-0 bg-[var(--ah-pink)]/20" />
          <Droplets count={20} seed={31} />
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
          <motion.h2 className="mt-3 font-display text-[clamp(4.6rem,20vw,17rem)] leading-[0.8] tracking-[-0.01em]" style={{ filter: titleBlur }}>
            <span className="block text-white [text-shadow:0_8px_60px_rgba(0,0,0,0.35)]">{c.title[0]}</span>
            <WetTitle text={c.title[1]} pink drips={[{ at: 18, h: 0.3, d: 4.4 }, { at: 64, h: 0.45, d: 5.2 }]} />
          </motion.h2>
        </Arrival>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 04 · the splash                                                     */
/* ------------------------------------------------------------------ */

/** The wall of water: a crown of splash, drawn as one shape with spray above it. */
function SplashWall() {
  return (
    <svg aria-hidden viewBox="0 0 400 520" preserveAspectRatio="none" className="h-full w-full">
      <defs>
        <linearGradient id="sk-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.22" stopColor="#c9f4f6" />
          <stop offset="0.55" stopColor="#22b8cc" />
          <stop offset="1" stopColor="#0a6f8d" />
        </linearGradient>
      </defs>
      <path
        d="M0 520 V 170 C 20 120 30 60 46 30 C 52 90 60 120 78 140 C 92 80 104 40 120 10 C 128 70 140 110 160 120 C 172 70 190 30 205 0 C 214 60 228 100 248 116 C 262 66 280 34 296 14 C 300 80 312 116 330 132 C 344 92 360 56 378 36 C 382 96 392 140 400 160 V 520 Z"
        fill="url(#sk-wall)"
      />
      {[
        [40, 8, 6],
        [96, -6, 4],
        [150, 20, 7],
        [222, -14, 5],
        [270, 4, 8],
        [340, 10, 5],
        [380, 0, 4],
        [180, -30, 3],
        [70, -24, 3],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fff" />
      ))}
    </svg>
  );
}

export function SplashDoor({ c, leaving }: { c: Chapter; leaving: Chapter }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const bridgeO = useTransform(p, [0, 0.06, 0.2, 0.28], [1, 1, 1, 0]);
  // the calm before: Samui, then drops hitting the lens, more and more
  const calmS = useTransform(p, [0, 0.4], [1, 1.12]);
  const drops1 = useTransform(p, [0.08, 0.18], [0, 1]);
  const drops2 = useTransform(p, [0.18, 0.28], [0, 1]);
  const drops3 = useTransform(p, [0.26, 0.36], [0, 1]);
  const shake = useTransform(p, [0.3, 0.32, 0.34, 0.36, 0.38], [0, -6, 5, -3, 0]);
  // the wall of water: bursts up from below and over the top
  const wallY = useTransform(p, [0.34, 0.5], ["105%", "-130%"]);
  const wallS = useTransform(p, [0.34, 0.5], [1, 1.6]);
  const flash = useTransform(p, [0.44, 0.47, 0.54], [0, 0.9, 0]);
  // the fight
  const fightO = useTransform(p, [0.46, 0.5], [0, 1]);
  const fightS = useTransform(p, [0.46, 1], [1.3, 1]);
  const titleS = useTransform(p, [0.5, 0.7], [1.5, 1]);
  const titleO = useTransform(p, [0.5, 0.58], [0, 1]);
  const metaO = useTransform(p, [0.66, 0.78], [0, 1]);

  if (reduce) {
    return (
      <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-24 text-center">
        <Footage slot={c.opener} />
        <div className="absolute inset-0 bg-[var(--sk-sea)]/55" />
        <h2 className="relative font-display text-[clamp(4rem,20vw,16rem)] leading-[0.8] text-white">{c.title.join("")}</h2>
        <p className="relative mt-5 text-[11px] font-semibold tracked text-white">{c.place}</p>
      </section>
    );
  }

  return (
    <section ref={ref} aria-label={`Chapter ${c.n}: ${c.name}`} className="relative h-[300svh]">
      <motion.div className="sticky top-0 h-[100svh] overflow-hidden bg-[var(--sk-sea)]" style={{ x: shake }}>
        {/* the calm */}
        <motion.div className="absolute inset-0" style={{ scale: calmS }}>
          <Footage slot={leaving.frames[1]} mounted />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-[var(--ah-dusk)]/25" />
        <Droplets count={10} seed={41} opacity={drops1} />
        <Droplets count={18} seed={42} opacity={drops2} />
        <Droplets count={30} seed={43} opacity={drops3} />

        <motion.p className="absolute inset-x-5 top-[22%] z-10 text-center font-serif text-[clamp(2rem,6vw,4.6rem)] italic leading-[1] text-white [text-shadow:0_4px_30px_rgba(0,0,0,0.45)]" style={{ opacity: bridgeO }}>
          {c.bridge}
        </motion.p>

        {/* the fight, under the wall */}
        <motion.div className="absolute inset-0" style={{ opacity: fightO }}>
          <motion.div className="absolute inset-0" style={{ scale: fightS }}>
            <Footage slot={c.opener} />
          </motion.div>
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(10,111,141,0.45) 0%, rgba(5,58,77,0.05) 40%, rgba(5,30,41,0.88) 100%)" }} />
          <Droplets count={16} seed={51} />
        </motion.div>

        {/* the wall */}
        <motion.div aria-hidden className="absolute inset-x-[-10%] bottom-0 z-20 h-[130%]" style={{ y: wallY, scaleX: wallS, transformOrigin: "50% 100%" }}>
          <SplashWall />
        </motion.div>
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-30 bg-white" style={{ opacity: flash }} />

        {/* the title, landing wet */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-5 text-center">
          <motion.h2 className="font-display uppercase leading-[0.8] tracking-[-0.005em]" style={{ scale: titleS, opacity: titleO }}>
            <span className="sr-only">{c.name}</span>
            <span aria-hidden className="block text-[clamp(5rem,26vw,22rem)]">
              <WetTitle text={c.title[0]} drips={[{ at: 12, h: 0.3, d: 3.8 }, { at: 46, h: 0.5, d: 5 }, { at: 82, h: 0.22, d: 4.2 }]} />
            </span>
            <span aria-hidden className="-mt-[0.06em] block text-[clamp(5rem,26vw,22rem)]">
              <WetTitle text={c.title[1]} pink drips={[{ at: 30, h: 0.42, d: 4.6 }, { at: 70, h: 0.28, d: 3.9 }]} />
            </span>
          </motion.h2>
          <motion.div style={{ opacity: metaO }} className="mt-8 flex flex-col items-center gap-3">
            <span className="sk-glass rounded-full px-4 py-2 text-[11px] font-semibold tracked text-white">{c.place}</span>
            <span className="text-[10px] tracked text-white/75">
              {c.n} / 04 · {c.light} · THAI NEW YEAR
            </span>
          </motion.div>
        </div>
        <div className="grain pointer-events-none absolute inset-0 z-30" />
      </motion.div>
    </section>
  );
}
