"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { chapters, fullMoonNote, type Chapter, type ChapterId } from "@/content/afterhours";
import { Focus, Footage, MaskLines, useCalm } from "../bir/Scenery";
import { CliffDoor, LettersDoor, MoonDoor, PostcardDoor } from "./Openers";

/**
 * THE JOURNEY — four chapters, each one door (Openers.tsx) and one screen of
 * substance: a line, three to five experiences, two or three frames, and
 * where the group goes next. That is the whole lesson from Sri Lanka: the
 * spectacle is in the doors, the content stays short.
 *
 * Every chapter body has its own layout and ground, so no two read alike:
 *   PHUKET   pink + white    a loud list, two frames stacked against it
 *   PHI PHI  white + pink    the experiences as stops on a boat's wake, postcards floating
 *   KRABI    dusk + white    a letterboxed cliff band, the experiences carved big
 *   MOON     black + neon    every experience a lit tube (pink and white only)
 */

const byId = (id: ChapterId) => chapters.find((c) => c.id === id)!;

/** The wrapper the chapter navigator reads. */
function ChapterShell({ c, children }: { c: Chapter; children: React.ReactNode }) {
  return (
    <div id={c.id} data-chapter={c.id} className="relative">
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* next stop                                                           */
/* ------------------------------------------------------------------ */

/** "NEXT → PHI PHI" — a line that draws itself across, in the chapter's own colours. */
function NextStop({ c, ink, accent, rule }: { c: Chapter; ink: string; accent: string; rule: string }) {
  const reduce = useCalm();
  if (!c.next) return null;
  const nextChapter = chapters[chapters.indexOf(c) + 1];
  return (
    <a href={nextChapter ? `#${nextChapter.id}` : "#week"} className="group mt-16 block sm:mt-24">
      <span className="flex items-center gap-4">
        <span className="text-[10px] font-semibold tracked" style={{ color: accent }}>
          NEXT
        </span>
        <motion.span
          aria-hidden
          className="h-px flex-1 origin-left"
          style={{ background: rule }}
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <span aria-hidden className="text-lg transition-transform duration-500 group-hover:translate-x-2" style={{ color: accent }}>
          →
        </span>
      </span>
      <span className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <span className="font-display text-[clamp(2rem,6vw,4rem)] leading-none" style={{ color: ink }}>
          {c.next.to}
        </span>
        <span className="font-serif text-[clamp(1.05rem,2.2vw,1.4rem)] italic" style={{ color: ink, opacity: 0.75 }}>
          {c.next.how}
        </span>
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* 01 · phuket                                                         */
/* ------------------------------------------------------------------ */

export function ChapterPhuket() {
  const c = byId("phuket");
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(p, [0, 1], ["8%", "-8%"]);
  const y2 = useTransform(p, [0, 1], ["22%", "-18%"]);
  const strip = c.experiences.map((e) => e.k);

  return (
    <ChapterShell c={c}>
      <LettersDoor c={c} />
      <section className="relative overflow-hidden bg-[var(--ah-pink)] text-white">
        {/* the energy: a tilted strip of the chapter's verbs, always moving */}
        <div aria-hidden className="relative -mx-4 -rotate-[1.6deg] overflow-hidden bg-white py-3 text-[var(--ah-pink)]">
          <div className="ah-marquee flex w-max whitespace-nowrap font-display text-[clamp(1.2rem,3vw,2rem)] tracking-[0.04em]">
            {[0, 1].map((k) => (
              <span key={k} className="flex">
                {[...strip, ...strip].map((s, i) => (
                  <span key={`${k}-${i}`} className="px-5">
                    {s} <span className="text-[var(--ah-dusk)]">✺</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        <div ref={ref} className="mx-auto grid max-w-[1280px] gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:px-14">
          <div>
            <MaskLines lines={[c.line]} as="p" className="font-serif text-[clamp(1.7rem,3.8vw,3rem)] leading-[1.08] tracking-[-0.01em]" />
            <ol className="mt-12 border-t border-white/30">
              {c.experiences.map((e, i) => (
                <motion.li
                  key={e.k}
                  className="group grid grid-cols-[3rem_1fr] items-baseline gap-x-4 border-b border-white/30 py-4 sm:grid-cols-[3.5rem_1fr_auto] sm:py-5"
                  initial={reduce ? false : { opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.7 }}
                  transition={{ duration: 0.7, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="font-display text-[1.7rem] leading-none text-[var(--ah-dusk)]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[clamp(1.4rem,3vw,2.1rem)] leading-none tracking-[0.01em] transition-colors duration-300 group-hover:text-[var(--ah-dusk)]">{e.k}</span>
                  <span className="col-start-2 mt-1 text-[0.95rem] text-white/80 sm:col-start-3 sm:mt-0 sm:text-right">{e.v}</span>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* two frames, overlapping, drifting at different speeds */}
          <div className="relative h-[96vw] max-h-[760px] sm:h-[80vw] lg:h-auto lg:min-h-[640px]">
            <motion.div className="absolute right-0 top-0 aspect-[4/5] w-[74%] overflow-hidden shadow-[10px_10px_0_0_#fff]" style={{ y: reduce ? undefined : y1 }}>
              <Footage slot={c.frames[0]} sizes="(min-width:1024px) 34vw, 74vw" />
            </motion.div>
            <motion.div className="absolute bottom-0 left-0 aspect-[4/3] w-[62%] overflow-hidden border-[6px] border-white shadow-[0_30px_60px_-20px_rgba(43,15,28,0.5)]" style={{ y: reduce ? undefined : y2 }}>
              <Footage slot={c.frames[1]} sizes="(min-width:1024px) 28vw, 62vw" />
              <span className="absolute bottom-2 left-3 font-hand text-[1.2rem] text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">after dark →</span>
            </motion.div>
          </div>
        </div>

        <div className="mx-auto max-w-[1280px] px-5 pb-20 sm:px-8 lg:px-14">
          <NextStop c={c} ink="#fff" accent="var(--ah-dusk)" rule="#fff" />
        </div>
      </section>
    </ChapterShell>
  );
}

/* ------------------------------------------------------------------ */
/* 02 · phi phi                                                        */
/* ------------------------------------------------------------------ */

export function ChapterPhiPhi() {
  const c = byId("phiphi");
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const ys = [useTransform(p, [0, 1], ["10%", "-12%"]), useTransform(p, [0, 1], ["30%", "-26%"]), useTransform(p, [0, 1], ["18%", "-6%"])];
  const wake = useTransform(p, [0.15, 0.6], [0, 1]);
  const tilts = [-3, 2.5, -1.5];

  return (
    <ChapterShell c={c}>
      <PostcardDoor c={c} leaving={byId("phuket")} />
      <section className="relative overflow-hidden text-[var(--ah-dusk)]" style={{ background: "linear-gradient(to bottom, #ffffff 0%, #fff6f9 60%, #ffe4ee 100%)" }}>
        <div ref={ref} className="mx-auto max-w-[1280px] px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28 lg:px-14">
          <MaskLines lines={[c.line]} as="p" className="mx-auto max-w-[26ch] text-center font-serif text-[clamp(1.8rem,4.2vw,3.3rem)] italic leading-[1.05] tracking-[-0.01em] text-[var(--ah-pink)]" />

          <div className="mt-16 grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            {/* the experiences as stops along a longtail's wake */}
            <ol className="relative pl-10">
              <svg aria-hidden className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-[4px] overflow-visible" preserveAspectRatio="none" viewBox="0 0 4 100">
                <line x1="2" y1="0" x2="2" y2="100" stroke="#ff4f87" strokeOpacity="0.2" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                <motion.line x1="2" y1="0" x2="2" y2="100" stroke="#ff4f87" strokeWidth="3" strokeDasharray="1 0" vectorEffect="non-scaling-stroke" style={{ pathLength: reduce ? 1 : wake }} />
              </svg>
              {c.experiences.map((e, i) => (
                <li key={e.k} className="relative pb-9 last:pb-0">
                  <span aria-hidden className="absolute -left-10 top-1 grid h-6 w-6 place-items-center rounded-full border-2 border-[var(--ah-pink)] bg-white text-[9px] font-bold text-[var(--ah-pink)]">
                    {i + 1}
                  </span>
                  <Focus delay={i * 0.06}>
                    <p className="text-[11px] font-semibold tracked text-[var(--ah-pink)]">{e.k}</p>
                    <p className="mt-1 font-serif text-[clamp(1.35rem,2.8vw,1.9rem)] leading-[1.15]">{e.v}</p>
                  </Focus>
                </li>
              ))}
            </ol>

            {/* three postcards, floating at three depths */}
            <div className="relative grid grid-cols-2 gap-4 sm:gap-6">
              {c.frames.map((f, i) => (
                <motion.figure
                  key={i}
                  className={`relative bg-white p-2 pb-8 shadow-[0_24px_50px_-18px_rgba(200,30,90,0.3)] sm:p-3 sm:pb-10 ${i === 0 ? "col-span-2" : ""}`}
                  style={{ y: reduce ? undefined : ys[i], rotate: tilts[i] }}
                >
                  <div className={`relative overflow-hidden ${i === 0 ? "aspect-[16/9]" : "aspect-[4/5]"}`}>
                    <Footage slot={f} sizes="(min-width:1024px) 30vw, 50vw" />
                  </div>
                  <figcaption className="absolute bottom-1.5 left-3 font-hand text-[1.05rem] text-[var(--ah-pink)] sm:bottom-2 sm:text-[1.25rem]">
                    {["from above", "by longtail", "no filter"][i]}
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>

          <NextStop c={c} ink="var(--ah-dusk)" accent="var(--ah-pink)" rule="var(--ah-pink)" />
        </div>
      </section>
    </ChapterShell>
  );
}

/* ------------------------------------------------------------------ */
/* 03 · krabi                                                          */
/* ------------------------------------------------------------------ */

export function ChapterKrabi() {
  const c = byId("krabi");
  const band = useRef<HTMLDivElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: band, offset: ["start end", "end start"] });
  const bandY = useTransform(p, [0, 1], ["-12%", "12%"]);
  const insetY = useTransform(p, [0, 1], ["30%", "-30%"]);

  return (
    <ChapterShell c={c}>
      <CliffDoor c={c} />
      <section className="relative overflow-hidden bg-[var(--ah-dusk)] text-white">
        <div className="grain pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[1280px] px-5 pt-20 sm:px-8 sm:pt-28 lg:px-14">
          <MaskLines lines={[c.line]} as="p" className="max-w-[30ch] font-serif text-[clamp(1.7rem,3.8vw,3rem)] leading-[1.08] text-white" />
        </div>

        {/* the cliff band: letterboxed, the frame sliding against the scroll */}
        <div ref={band} className="relative mt-14 sm:mt-20">
          <div className="relative mx-auto aspect-[4/5] w-full overflow-hidden sm:aspect-[21/9]">
            <motion.div className="absolute inset-[-14%_0]" style={{ y: reduce ? undefined : bandY }}>
              <Footage slot={c.frames[0]} sizes="100vw" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--ah-dusk)] via-transparent to-[var(--ah-dusk)]/40" />
            <motion.div
              className="absolute bottom-[8%] right-5 aspect-[3/4] w-[38%] overflow-hidden border border-[var(--ah-pink)]/60 sm:right-14 sm:w-[20%]"
              style={{ y: reduce ? undefined : insetY }}
            >
              <Footage slot={c.frames[1]} sizes="(min-width:640px) 20vw, 38vw" />
            </motion.div>
          </div>
        </div>

        {/* the experiences, carved: big type, outline and solid alternating */}
        <div className="relative mx-auto max-w-[1280px] px-5 pb-20 pt-10 sm:px-8 sm:pb-28 lg:px-14">
          <ul>
            {c.experiences.map((e, i) => (
              <li key={e.k} className="flex flex-col gap-1 border-b border-white/15 py-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
                <MaskLines
                  as="p"
                  lines={[e.k]}
                  className="font-display text-[clamp(2.3rem,7.2vw,5.6rem)] leading-[0.9] tracking-[0.005em]"
                  lineClassName={i % 2 ? "text-transparent [-webkit-text-stroke:1.5px_var(--ah-pink)]" : "text-white"}
                />
                <span className="pb-1 text-[0.98rem] text-white/65 sm:max-w-[26ch] sm:text-right">{e.v}</span>
              </li>
            ))}
          </ul>
          <NextStop c={c} ink="#fff" accent="var(--ah-pink)" rule="var(--ah-pink)" />
        </div>
      </section>
    </ChapterShell>
  );
}

/* ------------------------------------------------------------------ */
/* 04 · the full moon party                                            */
/* ------------------------------------------------------------------ */

const GLOWS = ["var(--ah-pink-hot)", "#ffffff", "var(--ah-pink-soft)", "var(--ah-pink)"];

/** A neon brush stroke — the body paint — drawn in as it arrives. */
function Stroke({ d, color, delay = 0 }: { d: string; color: string; delay?: number }) {
  const reduce = useCalm();
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth="14"
      strokeLinecap="round"
      style={{ filter: `drop-shadow(0 0 10px ${color})` }}
      initial={reduce ? false : { pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 1.3, delay, ease: [0.65, 0, 0.35, 1] }}
    />
  );
}

export function ChapterFullMoon() {
  const c = byId("fullmoon");
  const reduce = useCalm();

  return (
    <ChapterShell c={c}>
      <MoonDoor c={c} />
      <section className="relative overflow-hidden bg-[var(--ah-night)] text-white">
        <div className="relative mx-auto max-w-[1280px] px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:px-14">
          {/* body paint, across the top of the chapter */}
          <svg aria-hidden viewBox="0 0 1200 120" className="pointer-events-none absolute inset-x-0 top-0 h-[70px] w-full opacity-90 sm:h-[110px]">
            <Stroke d="M30 70 C 220 10, 380 110, 560 50" color="#ff2e8a" />
            <Stroke d="M640 40 C 760 100, 920 0, 1170 70" color="#ffffff" delay={0.25} />
            <Stroke d="M420 100 C 520 80, 600 110, 700 92" color="#ffb3cc" delay={0.5} />
          </svg>

          <MaskLines lines={[c.line]} as="p" className="mt-10 max-w-[28ch] font-serif text-[clamp(1.8rem,4vw,3.2rem)] italic leading-[1.06] text-white/90" />

          {/* every experience a lit tube */}
          <ul className="mt-14 grid gap-x-10 sm:grid-cols-2">
            {c.experiences.map((e, i) => (
              <motion.li
                key={e.k}
                className="border-t border-white/10 py-6"
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.1, delay: i * 0.18 }}
              >
                <span className="ah-neon ah-hum block font-display text-[clamp(2rem,5vw,3.6rem)] leading-[0.95]" style={{ ["--glow" as string]: GLOWS[i % GLOWS.length], animationDelay: `${i * 0.7}s` }}>
                  {e.k}
                </span>
                <span className="mt-2 block text-[0.98rem] text-white/60">{e.v}</span>
              </motion.li>
            ))}
          </ul>

          {/* the night, three frames under UV */}
          <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-[1.4fr_1fr_1fr] sm:gap-4">
            {c.frames.map((f, i) => (
              <div
                key={i}
                className={`relative isolate overflow-hidden ${i === 0 ? "col-span-2 aspect-[16/10] sm:col-span-1 sm:aspect-auto sm:h-full sm:min-h-[340px]" : "aspect-[3/4]"}`}
                style={{ background: `linear-gradient(135deg, ${["#c81e5a", "#ff2e8a", "#ffb3cc"][i]} 0%, #05040a 85%)` }}
              >
                <Footage slot={f} sizes="(min-width:640px) 33vw, 50vw" mediaClassName="mix-blend-luminosity opacity-80" />
                <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]" />
              </div>
            ))}
          </div>

          <p className="mt-6 max-w-[70ch] text-[0.8rem] leading-[1.55] text-white/45">{fullMoonNote}</p>

          <a href="#week" className="group mt-16 flex items-center gap-4 sm:mt-24">
            <span className="text-[10px] font-semibold tracked text-[var(--ah-pink)]">THE WHOLE TRIP, ON ONE SCREEN</span>
            <span aria-hidden className="h-px flex-1 bg-white/20" />
            <span aria-hidden className="text-[var(--ah-pink)] transition-transform group-hover:translate-y-1">↓</span>
          </a>
        </div>
      </section>
    </ChapterShell>
  );
}
