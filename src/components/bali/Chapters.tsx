"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { chapters, footage, clip, type Chapter } from "@/content/bali";
import { Note } from "../Bits";
import { Focus, Footage, MaskLines, useCalm } from "../bir/Scenery";

const EASE = [0.22, 1, 0.36, 1] as const;
const byId = (id: Chapter["id"]) => chapters.find((c) => c.id === id)!;

/* ------------------------------------------------------------------ */
/* the door: every chapter opens through a window                      */
/* ------------------------------------------------------------------ */

/**
 * THE WINDOW. The chapter's clip starts as a small frame in the middle of a
 * dark screen, the title set huge around it; as you scroll the frame opens to
 * full bleed, the title steps back, and the story line comes up over the
 * picture. Sticky, scroll-driven, no scroll-jacking. Under reduced motion it
 * is one still, full-bleed screen with everything in place.
 */
function Door({ c, ground }: { c: Chapter; ground: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const clipPath = useTransform(p, [0, 0.55], ["inset(26% 30% 26% 30% round 14px)", "inset(0% 0% 0% 0% round 0px)"]);
  const mediaScale = useTransform(p, [0, 0.55], [1.25, 1]);
  const titleScale = useTransform(p, [0, 0.5], [1, 0.82]);
  const titleO = useTransform(p, [0.35, 0.6], [1, 0]);
  const storyO = useTransform(p, [0.55, 0.75], [0, 1]);
  const storyY = useTransform(p, [0.55, 0.75], [30, 0]);
  const scrim = useTransform(p, [0.45, 0.75], [0, 1]);
  const [lit, setLit] = useState(false);
  useMotionValueEvent(p, "change", (v) => setLit(v > 0.02 && v < 0.98));

  if (reduce) {
    return (
      <div ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden px-5 pb-16 sm:px-8 lg:px-14">
        <Footage slot={c.opener} still />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
        <DoorWords c={c} />
      </div>
    );
  }

  return (
    <div ref={ref} className="relative h-[240svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: ground }}>
        <motion.div className="absolute inset-0" style={{ clipPath }}>
          <motion.div className="absolute inset-0" style={{ scale: mediaScale }}>
            <Footage slot={c.opener} still={!lit} sizes="100vw" />
          </motion.div>
          <motion.div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" style={{ opacity: scrim }} />
        </motion.div>

        {/* the title, around the window */}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center" style={{ scale: titleScale, opacity: titleO }}>
          <span className="text-[10px] font-semibold tracked sm:text-[12px]" style={{ color: c.tone }}>
            CHAPTER {c.n} · {c.place}
          </span>
          <span className="mt-3 font-display text-[clamp(3.6rem,15vw,13rem)] uppercase leading-[0.84] text-white mix-blend-difference">
            {c.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </span>
        </motion.div>

        <motion.div className="absolute inset-x-0 bottom-0 px-5 pb-14 sm:px-8 sm:pb-16 lg:px-14" style={{ opacity: storyO, y: storyY }}>
          <DoorWords c={c} />
        </motion.div>
      </div>
    </div>
  );
}

function DoorWords({ c }: { c: Chapter }) {
  return (
    <div className="relative mx-auto w-full max-w-[1280px]">
      <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-semibold tracked sm:text-[11px]" style={{ color: c.tone }}>
        <span>CHAPTER {c.n}</span>
        <span className="text-white/60">{c.place}</span>
        <span className="text-white/60">{c.nights} NIGHTS · {c.when}</span>
      </p>
      <h2 className="mt-3 font-display text-[clamp(3rem,9vw,7.5rem)] uppercase leading-[0.86] text-white">
        {c.title.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </h2>
      <p className="mt-5 max-w-[46ch] font-serif text-[clamp(1.15rem,2.4vw,1.6rem)] italic leading-[1.3] text-white/90">{c.story}</p>
    </div>
  );
}

/** "Next: fast boat to Gili" — the hand-off between chapters. */
function NextStop({ c, dark = true }: { c: Chapter; dark?: boolean }) {
  if (!c.next) return null;
  return (
    <Focus>
      <div className={`mx-auto mt-20 flex max-w-[1280px] flex-wrap items-center gap-x-5 gap-y-2 border-t pt-6 sm:mt-28 ${dark ? "border-white/15" : "border-black/15"}`}>
        <span className={`text-[10px] font-semibold tracked ${dark ? "text-white/50" : "text-black/50"}`}>NEXT</span>
        <span className="font-display text-[clamp(1.6rem,4vw,2.8rem)] leading-none">{c.next.to}</span>
        <span className={`font-hand text-[1.4rem] leading-none ${dark ? "text-white/60" : "text-black/60"}`}>{c.next.how.toLowerCase()} →</span>
      </div>
    </Focus>
  );
}

/* ------------------------------------------------------------------ */
/* 01 · the bali beginning                                             */
/* ------------------------------------------------------------------ */

/**
 * Energy. The six beats as a big type list; on desktop the frame beside it
 * swaps to whichever beat you are on (pointer or scroll), on phones each beat
 * carries its own frame. Then Holi as a full-bleed colour interlude, then
 * three frames thrown down like prints.
 */
export function ChapterBeginning() {
  const c = byId("beginning");
  const reduce = useCalm();
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section id={c.id} aria-label={`Chapter ${c.n}: ${c.title.join(" ")}`} className="relative bg-[var(--bl-ink)]">
      <Door c={c} ground="var(--bl-ink)" />

      <div className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-14">
        <div className="grain pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="text-[10px] font-semibold tracked text-[var(--bl-pink)]">THREE NIGHTS IN SEMINYAK · WHAT HAPPENS</p>
            <ol className="mt-6 border-t border-white/12">
              {c.experiences.map((x, i) => (
                <li
                  key={x.k}
                  ref={(el) => {
                    rows.current[i] = el;
                  }}
                  data-i={i}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  className="group border-b border-white/12 py-6 sm:py-7"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="w-7 shrink-0 font-display text-[1rem] tabular-nums transition-colors duration-300" style={{ color: active === i ? c.tone : "rgba(255,255,255,0.35)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className={`font-display text-[clamp(1.9rem,4.6vw,3.4rem)] uppercase leading-[0.95] transition-colors duration-300 ${active === i ? "text-white" : "text-white/45 lg:text-white/35"}`}>{x.k}</h3>
                      <p className="mt-2 max-w-[44ch] text-[1rem] leading-[1.55] text-white/70">{x.v}</p>
                      {x.note && <p className="mt-1.5 font-hand text-[1.2rem] leading-none text-[var(--bl-sunset)]">{x.note}</p>}
                    </div>
                  </div>
                  {/* phones: each beat carries its own frame */}
                  <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-[4px] lg:hidden">
                    <Footage slot={x.slot} still={active !== i} sizes="100vw" />
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* desktop: one frame, swapping */}
          <div className="hidden lg:block">
            <div className="sticky top-[12svh] aspect-[4/5] w-full overflow-hidden rounded-[4px] shadow-[0_50px_100px_-40px_rgba(255,79,135,0.45)]">
              {c.experiences.map((x, i) => (
                <motion.div key={x.k} className="absolute inset-0" initial={false} animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 1.06 }} transition={{ duration: reduce ? 0 : 0.8, ease: EASE }}>
                  <Footage slot={x.slot} still={active !== i} sizes="45vw" />
                </motion.div>
              ))}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-6 font-display text-[2.2rem] leading-none text-white">{c.experiences[active].k}</span>
              <span className="absolute right-6 top-5 font-display text-[1rem] tabular-nums text-white/80">
                {String(active + 1).padStart(2, "0")} / {String(c.experiences.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>

      <HoliBand />

      <div className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-14">
        <div className="relative mx-auto max-w-[1280px]">
          <MaskLines lines={["Days that never go", "exactly as planned."]} className="max-w-[18ch] font-serif text-[clamp(2.2rem,5.6vw,4.6rem)] leading-[0.98] tracking-[-0.02em] text-white" />
          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.8fr)_minmax(0,1fr)] lg:items-start">
            {c.frames.map((f, i) => (
              <motion.figure
                key={f.alt}
                className={`relative ${i === 0 ? "col-span-2 lg:col-span-1" : ""} ${i === 1 ? "lg:mt-24" : ""} ${i === 2 ? "lg:mt-10" : ""}`}
                initial={reduce ? false : { opacity: 0, y: 40, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: [-1.5, 2, -1][i] }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1, delay: i * 0.1, ease: EASE }}
              >
                <div className="bg-[var(--bl-bone)] p-1.5 pb-9 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.9)] sm:p-2 sm:pb-11">
                  <div className={`relative overflow-hidden ${i === 0 ? "aspect-[16/10]" : i === 1 ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
                    <Footage slot={f} sizes="(min-width:1024px) 30vw, 50vw" />
                  </div>
                </div>
                <figcaption className="absolute bottom-2 left-3 font-hand text-[1.1rem] leading-none text-[var(--bl-ink)] sm:bottom-3 sm:text-[1.3rem]">
                  {["broken beach, nusa penida", "villa rules: jump", "canggu, from above"][i]}
                </figcaption>
              </motion.figure>
            ))}
          </div>
          <NextStop c={c} />
        </div>
      </div>
    </section>
  );
}

/**
 * HOLI, 22 MARCH. The one moment on the page that is pure colour: the clip
 * under five breathing clouds of pigment, blended into it, and the date set
 * huge. The clouds are radial gradients, not blur filters (cheap on phones).
 */
function HoliBand() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(p, [0, 1], ["-10%", "10%"]);
  const blooms = [
    { c: "255,79,135", x: "8%", y: "12%", s: "48vmax" },
    { c: "255,196,0", x: "62%", y: "-8%", s: "42vmax" },
    { c: "46,196,196", x: "70%", y: "58%", s: "46vmax" },
    { c: "140,82,255", x: "-6%", y: "62%", s: "40vmax" },
    { c: "255,122,61", x: "38%", y: "40%", s: "34vmax" },
  ];
  return (
    <div ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#1a0b14] px-5 py-24 sm:px-8 lg:px-14">
      <motion.div className="absolute inset-[-12%_0]" style={{ y: reduce ? undefined : y }}>
        <Footage slot={clip(footage.holiAerial, "A Holi celebration from above, the crowd in pink and green", "50% 50%")} sizes="100vw" />
      </motion.div>
      <div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-screen">
        {blooms.map((b, i) => (
          <span
            key={i}
            className="bl-bloom absolute rounded-full"
            style={{ left: b.x, top: b.y, width: b.s, height: b.s, background: `radial-gradient(circle, rgba(${b.c},0.55) 0%, rgba(${b.c},0.18) 38%, transparent 68%)`, animationDelay: `${-i * 1.7}s` }}
          />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/40" />
      <div className="relative mx-auto w-full max-w-[1280px]">
        <p className="text-[10px] font-semibold tracked text-white/85 sm:text-[11px]">DAY 03 · SATURDAY NIGHT ENERGY ON A MONDAY</p>
        <h3 className="mt-4 font-display uppercase leading-[0.84] text-white">
          <MaskLines as="p" lines={["22 MARCH."]} className="text-[clamp(3.6rem,14vw,11rem)]" />
          <MaskLines as="p" lines={["HOLI, BALI EDITION."]} delay={0.15} className="text-[clamp(2rem,7vw,5.6rem)] text-[#ffd84d]" />
        </h3>
        <Focus delay={0.3}>
          <p className="mt-6 max-w-[40ch] font-serif text-[clamp(1.15rem,2.4vw,1.6rem)] italic text-white/90">Colours, music, the festive atmosphere and the whole group. Then the Seminyak and Canggu party scene.</p>
        </Focus>
        <div className="mt-8">
          <Note className="text-[1.35rem] text-white/80" rotate={-2}>
            wear white. you won&apos;t get it back.
          </Note>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 02 · lost in gili                                                   */
/* ------------------------------------------------------------------ */

/**
 * The calm one, and the only light chapter: sand ground, lagoon accent. The
 * island is a loop: the route draws itself around it as you scroll and the
 * six beats light up as the line reaches them. Then three postcards that
 * drift sideways, slower than the page.
 */
const LOOP = "M300 60 C 430 60 540 150 540 270 C 540 400 440 480 300 480 C 160 480 60 400 60 270 C 60 150 170 60 300 60 Z";

function IslandLoop({ count, color }: { count: number; color: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 0.75", "end 0.45"] });
  const len = useTransform(p, [0, 1], [0, 1]);
  const [pts, setPts] = useState<{ x: number; y: number }[]>([]);
  const [reached, setReached] = useState(reduce ? count : 0);
  const [bike, setBike] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = path.current;
    if (!el) return;
    const L = el.getTotalLength();
    setPts(Array.from({ length: count }, (_, i) => el.getPointAtLength(((i + 0.5) / count) * L)));
  }, [count]);

  useMotionValueEvent(len, "change", (v) => {
    setReached(Math.floor(v * count + 0.5));
    const el = path.current;
    if (el) setBike(el.getPointAtLength(v * el.getTotalLength()));
  });

  return (
    <div ref={ref} className="relative mx-auto aspect-[600/540] w-full max-w-[560px]">
      <svg viewBox="0 0 600 540" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id="bl-isle" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e9f2dc" />
            <stop offset="70%" stopColor="#f3ecd9" />
            <stop offset="100%" stopColor="#f6eee2" />
          </radialGradient>
        </defs>
        {/* the sea ring and the island */}
        <path d={LOOP} fill="none" stroke="rgba(46,196,196,0.25)" strokeWidth="56" />
        <path d={LOOP} fill="url(#bl-isle)" />
        <path d={LOOP} fill="none" stroke="rgba(12,10,11,0.18)" strokeWidth="2" strokeDasharray="2 8" />
        <motion.path ref={path} d={LOOP} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" style={{ pathLength: reduce ? 1 : len }} />
        <text x="300" y="262" textAnchor="middle" className="font-display" fontSize="30" fill="rgba(12,10,11,0.75)">
          GILI T
        </text>
        <text x="300" y="292" textAnchor="middle" fontSize="12" letterSpacing="4" fill="rgba(12,10,11,0.45)">
          NO CARS. ONE LOOP.
        </text>
        {pts.map((pt, i) => (
          <g key={i} transform={`translate(${pt.x} ${pt.y})`}>
            <circle r="17" fill={i < reached ? color : "#f6eee2"} stroke={color} strokeWidth="2.5" style={{ transition: "fill 0.4s" }} />
            <text y="5" textAnchor="middle" fontSize="13" fontWeight="700" fill={i < reached ? "#fff" : color}>
              {i + 1}
            </text>
          </g>
        ))}
        {bike && !reduce && reached < count && (
          <g transform={`translate(${bike.x} ${bike.y})`}>
            <circle r="7" fill="#0c0a0b" />
            <circle r="13" fill="none" stroke="#0c0a0b" strokeOpacity="0.2" strokeWidth="2" />
          </g>
        )}
      </svg>
      <span className="absolute bottom-0 right-0 text-[9px] tracked text-black/40">NOT TO SCALE</span>
    </div>
  );
}

export function ChapterGili() {
  const c = byId("gili");
  const reduce = useCalm();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(p, [0, 1], ["6%", "-10%"]);

  return (
    <section id={c.id} aria-label={`Chapter ${c.n}: ${c.title.join(" ")}`} className="relative bg-[var(--bl-sand)] text-[var(--bl-ink)]">
      <Door c={c} ground="var(--bl-sand)" />

      <div className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-14">
        <div aria-hidden className="pointer-events-none absolute right-0 top-0 h-[70vmax] w-[70vmax] translate-x-1/3 -translate-y-1/4 rounded-full" style={{ background: "radial-gradient(circle, rgba(46,196,196,0.28) 0%, rgba(46,196,196,0.06) 45%, transparent 70%)" }} />
        <div className="relative mx-auto max-w-[1280px]">
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="text-[10px] font-semibold tracked text-[var(--bl-lagoon-deep)]">TWO NIGHTS ON GILI TRAWANGAN · THE LOOP</p>
              <MaskLines lines={["No traffic.", "No rush."]} className="mt-5 font-serif text-[clamp(2.6rem,6.4vw,5.2rem)] leading-[0.95] tracking-[-0.02em]" />
              <ol className="mt-10 space-y-5">
                {c.experiences.map((x, i) => (
                  <motion.li
                    key={x.k}
                    className="grid grid-cols-[2.2rem_1fr] gap-x-4"
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 0.7, delay: i * 0.05, ease: EASE }}
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full border-2 text-[12px] font-bold" style={{ borderColor: c.tone, color: "var(--bl-lagoon-deep)" }}>
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-[clamp(1.35rem,2.6vw,1.8rem)] uppercase leading-none">{x.k}</h3>
                      <p className="mt-1 text-[0.98rem] leading-[1.5] text-black/65">{x.v}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
            <IslandLoop count={c.experiences.length} color={c.tone} />
          </div>

          {/* the two hero frames of the chapter, side by side */}
          <div className="mt-20 grid gap-3 sm:mt-28 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] sm:gap-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] sm:aspect-auto">
              <Footage slot={c.experiences[4].slot} sizes="(min-width:640px) 58vw, 100vw" />
              <span className="absolute bottom-4 left-5 font-hand text-[1.5rem] text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.5)]">what day is it?</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:gap-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] sm:aspect-[16/11]">
                <Footage slot={c.experiences[2].slot} sizes="(min-width:640px) 40vw, 50vw" />
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] sm:aspect-[16/11]">
                <Footage slot={c.experiences[3].slot} sizes="(min-width:640px) 40vw, 50vw" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* postcards, drifting slower than the page */}
      <div ref={ref} className="relative overflow-hidden pb-24 sm:pb-32">
        <motion.div className="flex gap-4 px-5 sm:gap-8 sm:px-8 lg:px-14" style={{ x: reduce ? undefined : drift }}>
          {c.frames.map((f, i) => (
            <figure key={f.alt} className="w-[72vw] shrink-0 bg-white p-2 pb-10 shadow-[0_30px_60px_-30px_rgba(11,90,99,0.6)] sm:w-[44vw] lg:w-[34vw]" style={{ rotate: `${[-2, 1.5, -1][i]}deg` }}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Footage slot={f} sizes="(min-width:1024px) 34vw, 72vw" />
              </div>
              <figcaption className="mt-2 flex items-baseline justify-between px-1 font-hand text-[1.25rem] text-[var(--bl-lagoon-deep)]">
                <span>{["under the boat", "golden hour, again", "the gilis, from up there"][i]}</span>
                <span className="text-[0.95rem] text-black/40">gili t</span>
              </figcaption>
            </figure>
          ))}
        </motion.div>
        <div className="px-5 sm:px-8 lg:px-14">
          <div className="text-[var(--bl-ink)]">
            <NextStop c={c} dark={false} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 03 · the ubud reset                                                 */
/* ------------------------------------------------------------------ */

/**
 * Lush and cinematic: jungle ground, rice-green accent. A letterboxed band
 * whose black bars draw back as it arrives (the widescreen moment of the
 * page), then the six beats as a mosaic of frames, then the last evening.
 */
function Letterbox() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const bar = useTransform(p, [0, 1], ["22%", "8%"]);
  return (
    <div ref={ref} className="relative h-[70svh] min-h-[420px] overflow-hidden bg-black sm:h-[85svh]">
      <Footage slot={clip(footage.sekumpul, "Sekumpul Waterfall falling through the jungle", "50% 50%")} sizes="100vw" />
      <motion.div aria-hidden className="absolute inset-x-0 top-0 bg-black" style={{ height: reduce ? "8%" : bar }} />
      <motion.div aria-hidden className="absolute inset-x-0 bottom-0 bg-black" style={{ height: reduce ? "8%" : bar }} />
      <div className="absolute inset-x-0 bottom-[12%] px-5 text-center sm:px-8">
        <p className="mx-auto inline-block bg-black/55 px-3 py-1.5 font-serif text-[clamp(1.05rem,2.4vw,1.5rem)] italic text-white">“Okay. This was worth the drive.”</p>
      </div>
    </div>
  );
}

export function ChapterUbud() {
  const c = byId("ubud");
  const reduce = useCalm();
  return (
    <section id={c.id} aria-label={`Chapter ${c.n}: ${c.title.join(" ")}`} className="relative bg-[var(--bl-jungle)]">
      <Door c={c} ground="var(--bl-jungle)" />
      <Letterbox />

      <div className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-14">
        <div className="grain pointer-events-none absolute inset-0" />
        <div aria-hidden className="pointer-events-none absolute left-0 top-1/3 h-[60vmax] w-[60vmax] -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(circle, rgba(185,226,122,0.14) 0%, transparent 65%)" }} />
        <div className="relative mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-semibold tracked text-[var(--bl-rice)]">TWO NIGHTS IN UBUD · THE WILD SIDE</p>
              <MaskLines lines={["Mud on the ATV.", "Spray off the falls."]} className="mt-5 font-serif text-[clamp(2.4rem,6vw,5rem)] leading-[0.96] tracking-[-0.02em] text-white" />
            </div>
            <Note className="text-[1.5rem] text-[var(--bl-rice)]" rotate={-4}>
              the reset you didn&apos;t know you needed
            </Note>
          </div>

          <ul className="mt-14 grid auto-rows-[minmax(0,1fr)] grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
            {c.experiences.map((x, i) => {
              const big = i === 0 || i === 3;
              return (
                <motion.li
                  key={x.k}
                  className={`group relative isolate overflow-hidden rounded-[4px] ${big ? "col-span-2 aspect-[16/10] lg:row-span-2 lg:aspect-auto" : "aspect-[4/5] lg:aspect-square"}`}
                  initial={reduce ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease: EASE }}
                >
                  <div className="absolute inset-0 -z-10 transition-transform duration-[1200ms] group-hover:scale-105">
                    <Footage slot={x.slot} sizes={big ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw"} />
                  </div>
                  <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="flex h-full flex-col justify-end p-4 sm:p-6">
                    <span className="font-display text-[0.95rem] text-[var(--bl-rice)]">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className={`mt-1 font-display uppercase leading-[0.92] text-white ${big ? "text-[clamp(1.8rem,4vw,3.2rem)]" : "text-[clamp(1.2rem,2.4vw,1.7rem)]"}`}>{x.k}</h3>
                    <p className={`mt-1.5 leading-snug text-white/75 ${big ? "max-w-[36ch] text-[1rem]" : "text-[0.85rem] sm:text-[0.92rem]"}`}>{x.v}</p>
                  </div>
                </motion.li>
              );
            })}
          </ul>

          {/* the last evening */}
          <div className="mt-24 grid items-center gap-10 sm:mt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div className="relative aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-[4px] justify-self-center lg:justify-self-start">
              <Footage slot={c.frames[1]} sizes="(min-width:1024px) 30vw, 80vw" />
            </div>
            <div>
              <p className="text-[10px] font-semibold tracked text-[var(--bl-rice)]">DAY 08 · 27 MARCH</p>
              <MaskLines lines={["A final chapter", "worth remembering."]} className="mt-4 font-display text-[clamp(2.6rem,6.6vw,5.6rem)] uppercase leading-[0.9] text-white" />
              <Focus delay={0.2}>
                <p className="mt-6 max-w-[42ch] font-serif text-[clamp(1.15rem,2.3vw,1.5rem)] italic text-white/80">Eight days ago you were strangers at a villa in Seminyak. Now you&apos;re the people in each other&apos;s camera roll.</p>
              </Focus>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
