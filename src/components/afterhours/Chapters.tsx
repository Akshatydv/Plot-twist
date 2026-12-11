"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { chapters, itinerary, packList, songkranNote, type Chapter, type ChapterId } from "@/content/afterhours";
import { Focus, Footage, MaskLines, useCalm } from "../bir/Scenery";
import { DiveDoor, DropDoor, PostcardDoor, SplashDoor, WetTitle } from "./Openers";
import { Bubbles, Caustics, Drop, Droplets, Wave } from "./Water";

/**
 * THE JOURNEY — four chapters, each one door (Openers.tsx) and one screen of
 * substance: a line, the experiences, two or three frames, and where the group
 * goes next. The spectacle is in the doors; the content stays short.
 *
 *   KRABI     dusk + white       a letterboxed cliff band, the experiences carved big
 *   PHI PHI   white + pink       the experiences as stops on a boat's wake, postcards floating
 *   SAMUI     pink + white       a loud list, two frames stacked against it
 *   SONGKRAN  hot pink + water   three days as wet glass, bubbles, the pack list
 */

const byId = (id: ChapterId) => chapters.find((c) => c.id === id)!;

function ChapterShell({ c, children }: { c: Chapter; children: React.ReactNode }) {
  return (
    <div id={c.id} data-chapter={c.id} className="relative">
      {children}
    </div>
  );
}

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
/* 01 · krabi                                                          */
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
      <DropDoor c={c} />
      <section className="relative overflow-hidden bg-[var(--ah-dusk)] text-white">
        <div className="grain pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[1280px] px-5 pt-20 sm:px-8 sm:pt-28 lg:px-14">
          <MaskLines lines={[c.line]} as="p" className="max-w-[30ch] font-serif text-[clamp(1.7rem,3.8vw,3rem)] leading-[1.08] text-white" />
        </div>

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
      <DiveDoor c={c} leaving={byId("krabi")} />
      <section className="relative overflow-hidden text-[var(--ah-dusk)]" style={{ background: "linear-gradient(to bottom, #ffffff 0%, #fff6f9 60%, #ffe4ee 100%)" }}>
        <Caustics className="opacity-60" />
        <div ref={ref} className="relative mx-auto max-w-[1280px] px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28 lg:px-14">
          <MaskLines lines={[c.line]} as="p" className="mx-auto max-w-[26ch] text-center font-serif text-[clamp(1.8rem,4.2vw,3.3rem)] italic leading-[1.05] tracking-[-0.01em] text-[var(--ah-pink)]" />

          <div className="mt-16 grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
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
                    {["by speedboat", "by longtail", "no filter"][i]}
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
/* 03 · koh samui                                                      */
/* ------------------------------------------------------------------ */

export function ChapterSamui() {
  const c = byId("samui");
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(p, [0, 1], ["8%", "-8%"]);
  const y2 = useTransform(p, [0, 1], ["22%", "-18%"]);
  const strip = c.experiences.map((e) => e.k);

  return (
    <ChapterShell c={c}>
      <PostcardDoor c={c} leaving={byId("phiphi")} />
      <section className="relative overflow-hidden bg-[var(--ah-pink)] text-white">
        <div aria-hidden className="relative -mx-4 -rotate-[1.6deg] overflow-hidden bg-white py-3 text-[var(--ah-pink)]">
          <div className="ah-marquee flex w-max whitespace-nowrap font-display text-[clamp(1.2rem,3vw,2rem)] tracking-[0.04em]">
            {[0, 1].map((k) => (
              <span key={k} className="flex">
                {[...strip, ...strip].map((s, i) => (
                  <span key={`${k}-${i}`} className="px-5">
                    {s} <span className="text-[var(--ah-dusk)]">●</span>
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
                  <span className="col-start-2 mt-1 text-[0.95rem] text-white/85 sm:col-start-3 sm:mt-0 sm:text-right">{e.v}</span>
                </motion.li>
              ))}
            </ol>
          </div>

          <div className="relative h-[96vw] max-h-[760px] sm:h-[80vw] lg:h-auto lg:min-h-[640px]">
            <motion.div className="absolute right-0 top-0 aspect-[4/5] w-[74%] overflow-hidden shadow-[10px_10px_0_0_#fff]" style={{ y: reduce ? undefined : y1 }}>
              <Footage slot={c.frames[0]} sizes="(min-width:1024px) 34vw, 74vw" />
              <span className="absolute bottom-3 left-4 font-hand text-[1.4rem] text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">practice round</span>
            </motion.div>
            <motion.div className="absolute bottom-0 left-0 aspect-[4/3] w-[62%] overflow-hidden border-[6px] border-white shadow-[0_30px_60px_-20px_rgba(43,15,28,0.5)]" style={{ y: reduce ? undefined : y2 }}>
              <Footage slot={c.frames[1]} sizes="(min-width:1024px) 28vw, 62vw" />
              <span className="absolute bottom-2 left-3 font-hand text-[1.2rem] text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">the other sea →</span>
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
/* 04 · songkran                                                       */
/* ------------------------------------------------------------------ */

const SONGKRAN_DAYS = itinerary.days.filter((d) => d.ground === "songkran");

export function ChapterSongkran() {
  const c = byId("songkran");
  const reduce = useCalm();

  return (
    <ChapterShell c={c}>
      <SplashDoor c={c} leaving={byId("samui")} />
      <section className="relative overflow-hidden text-white" style={{ background: "linear-gradient(to bottom, #ff2e8a 0%, #ff4f87 38%, #c81e5a 75%, #2b0f1c 100%)" }}>
        <Caustics className="opacity-80" />
        <Bubbles count={26} seed={61} />
        <div className="relative mx-auto max-w-[1280px] px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:px-14">
          <MaskLines lines={[c.line]} as="p" className="max-w-[30ch] font-serif text-[clamp(1.8rem,4vw,3.2rem)] italic leading-[1.06] text-white" />

          {/* the three days, as wet glass */}
          <ol className="mt-14 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {SONGKRAN_DAYS.map((d, i) => (
              <motion.li
                key={d.day}
                className="sk-glass relative overflow-hidden rounded-[22px] p-5 sm:p-6"
                initial={reduce ? false : { opacity: 0, y: 40, rotate: i % 2 ? 2 : -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <Droplets count={6} seed={70 + i} />
                <p className="relative text-[10px] font-semibold tracked text-white/80">DAY {i + 1} OF SONGKRAN</p>
                <p className="relative mt-2 font-display text-[clamp(4.5rem,12vw,7.5rem)] leading-[0.8]">
                  <WetTitle text={d.date} pink={i === 1} />
                  <span className="ml-2 align-top text-[0.28em] tracking-[0.1em] text-white/80">APR</span>
                </p>
                <p className="relative mt-3 font-display text-[clamp(1.4rem,2.6vw,1.9rem)] leading-none">{d.title}</p>
                <p className="relative mt-2 font-serif text-[1.1rem] italic leading-snug text-white/85">{d.beats[2]?.what ?? d.beats[1].what}</p>
              </motion.li>
            ))}
          </ol>

          {/* the experiences: each one lands with a drop */}
          <ul className="mt-16 grid gap-x-10 sm:grid-cols-2">
            {c.experiences.map((e, i) => (
              <motion.li
                key={e.k}
                className="flex items-start gap-4 border-t border-white/25 py-6"
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              >
                <motion.span
                  aria-hidden
                  className="mt-1 block w-[22px] shrink-0"
                  initial={reduce ? false : { y: -60, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 12, delay: 0.15 + (i % 2) * 0.1 }}
                >
                  <Drop className="h-auto w-full" glow={false} />
                </motion.span>
                <span>
                  <span className="block font-display text-[clamp(1.8rem,4.4vw,3.2rem)] leading-[0.95]">{e.k}</span>
                  <span className="mt-2 block text-[1rem] text-white/80">{e.v}</span>
                </span>
              </motion.li>
            ))}
          </ul>

          {/* the fight, three frames */}
          <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-[1.3fr_1fr_1fr] sm:gap-4">
            {c.frames.map((f, i) => (
              <motion.div
                key={i}
                className={`relative overflow-hidden rounded-[18px] border-[3px] border-white/80 ${i === 0 ? "col-span-2 aspect-[16/11] sm:col-span-1 sm:aspect-auto sm:h-full sm:min-h-[380px]" : "aspect-[3/4]"}`}
                initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Footage slot={f} sizes="(min-width:640px) 33vw, 50vw" />
                <Droplets count={8} seed={80 + i} />
                <span className="absolute bottom-2 left-3 font-hand text-[1.25rem] text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">{["ambush incoming", "zero dry", "and then, the night"][i]}</span>
              </motion.div>
            ))}
          </div>

          {/* the pack list */}
          <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="text-[10px] font-semibold tracked text-[var(--ah-pink-soft)]">BEFORE YOU FLY</p>
              <h3 className="mt-3 font-display text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.88]">
                <WetTitle text="PACK" />
                <br />
                <WetTitle text="LIGHT." pink />
              </h3>
              <p className="mt-4 max-w-[36ch] font-serif text-[1.2rem] italic text-white/85">Everything you bring will get wet. Plan accordingly.</p>
            </div>
            <motion.div
              className="relative rotate-[1.5deg] rounded-[6px] bg-white p-6 pl-12 text-[var(--ah-dusk)] shadow-[0_30px_60px_-20px_rgba(43,15,28,0.6)] sm:p-8 sm:pl-16"
              style={{ backgroundImage: "repeating-linear-gradient(180deg, transparent 0 39px, rgba(255,79,135,0.18) 39px 40px)" }}
              initial={reduce ? false : { opacity: 0, y: 30, rotate: -4 }}
              whileInView={{ opacity: 1, y: 0, rotate: 1.5 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <span aria-hidden className="absolute inset-y-0 left-7 w-[2px] bg-[var(--ah-pink)]/50 sm:left-10" />
              <p className="text-[10px] font-semibold tracked text-[var(--ah-pink)]">{packList.title}</p>
              <ul className="mt-3 font-hand text-[clamp(1.5rem,3.2vw,1.95rem)] leading-[40px]">
                {packList.items.map((it) => (
                  <li key={it}>☑ {it}</li>
                ))}
                <li className="text-[var(--ah-pink)] line-through decoration-2">☒ {packList.crossed}</li>
              </ul>
            </motion.div>
          </div>

          <p className="mt-14 max-w-[70ch] text-[0.8rem] leading-[1.55] text-white/60">{songkranNote}</p>

          <a href="#week" className="group mt-16 flex items-center gap-4 sm:mt-24">
            <span className="text-[10px] font-semibold tracked text-white">ALL EIGHT DAYS, ONE BY ONE</span>
            <span aria-hidden className="h-px flex-1 bg-white/30" />
            <span aria-hidden className="text-white transition-transform group-hover:translate-y-1">↓</span>
          </a>
        </div>
        <Wave fill="#07040a" back="rgba(255,46,138,0.5)" />
      </section>
    </ChapterShell>
  );
}
