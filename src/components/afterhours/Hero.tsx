"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { brand } from "@/content/site";
import { ahIndex, chapters, contactLine, hero, liveTier, offer, preRegisterHref, premise, priceTiers, trip } from "@/content/afterhours";
import { PLOT_EVENTS, track } from "@/lib/analytics";
import { JourneyMenu } from "../JourneyMenu";
import { SectionLabel, Note } from "../Bits";
import { Focus, Footage, MaskLines, useCalm } from "../bir/Scenery";
import { WetTitle } from "./Openers";
import { Countdown, Droplets, Wave } from "./Water";

/**
 * 00 · THE HERO — a film of Songkran and the islands, water on the lens, the
 * title, the countdown, the offer.
 *
 * The film is a 20-second cut of Thailand (longtails between limestone,
 * Railay from the air, the water, the pool, sunrise, the night) in two cuts:
 * wide for landscape screens, tall for phones. The poster is the LCP; the
 * video is chosen after mount, plays only while on screen, and is never
 * loaded under reduced motion. As you leave, the camera pushes in and the
 * frame goes black, so the first chapter (which opens on black) arrives
 * without a seam.
 */
function HeroFilm({ reduce }: { reduce: boolean }) {
  const v = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const { wide, tall, alt } = hero.video;

  useEffect(() => {
    if (reduce) return;
    setSrc(window.matchMedia("(max-aspect-ratio: 1/1)").matches ? tall.src : wide.src);
  }, [reduce, wide.src, tall.src]);

  useEffect(() => {
    const el = v.current;
    if (!el || !src) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, [src]);

  return (
    <>
      <picture>
        <source media="(max-aspect-ratio: 1/1)" srcSet={tall.poster} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={wide.poster} alt={alt} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      {src && (
        <video ref={v} key={src} src={src} muted loop playsInline autoPlay preload="auto" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
      )}
    </>
  );
}

/** The hero. */
export function AfterHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(p, [0, 1], [1, 1.25]);
  const dark = useTransform(p, [0.2, 0.95], [0, 1]);
  const textY = useTransform(p, [0, 0.55], [0, -110]);
  const textO = useTransform(p, [0.08, 0.5], [1, 0]);
  const m = <T,>(v: T) => (reduce ? undefined : v);

  return (
    <section id="top" ref={ref} className={reduce ? "relative h-[100svh]" : "relative h-[160svh]"}>
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[var(--ah-ink)]">
        <motion.div className="absolute inset-0" style={{ scale: m(scale) }}>
          <HeroFilm reduce={reduce} />
        </motion.div>
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.3) 42%, rgba(0,0,0,0) 65%), linear-gradient(to bottom, rgba(0,0,0,0.5), transparent 22%)" }}
        />
        <Droplets count={22} seed={5} />
        <div className="grain pointer-events-none absolute inset-0" />
        {!reduce && <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: dark }} />}

        <motion.div className="relative z-10 flex h-full flex-col px-5 pb-10 pt-5 sm:px-8 sm:pb-12 sm:pt-6 lg:px-14" style={{ y: m(textY), opacity: m(textO) }}>
          <header className="flex items-start justify-between gap-4">
            <JourneyMenu tone="night" />
            <div className="pt-2 text-right text-[10px] tracked text-[var(--ah-bone)]/75 sm:text-[11px]">
              {brand.metaNav.join("  /  ")}
              <div className="mt-2 font-hand text-lg normal-case tracking-normal text-[var(--ah-bone)]/65 sm:text-xl">{brand.instagram}</div>
            </div>
          </header>

          <div className="mt-auto">
            <motion.a
              href={preRegisterHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => track(PLOT_EVENTS.requestInvite)}
              className="sk-glass mb-5 inline-flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-[10px] font-semibold tracked text-white sm:text-[11px]"
              initial={reduce ? false : { opacity: 0, y: -10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="whitespace-nowrap rounded-full bg-[var(--ah-pink-hot)] px-2.5 py-1 text-white">{offer.short}</span>
              <span className="whitespace-nowrap sm:hidden">FIRST 5 SPOTS</span>
              <span className="hidden whitespace-nowrap sm:inline">FIRST 5 SPOTS · TILL 25 DEC</span>
            </motion.a>
            <motion.p
              className="text-[10px] font-semibold tracked text-[var(--ah-pink)] sm:text-[11px]"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              {hero.kicker}
            </motion.p>

            <h1 className="mt-4 font-display uppercase text-[var(--ah-bone)]">
              <span className="sr-only">
                {hero.country}: {hero.title.join(" ")}
              </span>
              <span aria-hidden className="block overflow-hidden">
                <motion.span
                  className="block text-[clamp(1.4rem,4.4vw,3.2rem)] leading-none tracking-[0.18em] text-[var(--ah-pink)]"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  {hero.country} —
                </motion.span>
              </span>
              <span aria-hidden className="mt-2 block text-[clamp(3.3rem,min(15vw,18svh),12rem)] leading-[0.86] tracking-[-0.005em]">
                {hero.title.map((line, i) => (
                  <span key={line} className="block overflow-hidden pb-[0.04em]">
                    <motion.span
                      className="block"
                      initial={reduce ? false : { y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 1.1, delay: 0.4 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <WetTitle text={line} pink={i === 1} drips={i === 0 ? [{ at: 9, h: 0.26, d: 4.2 }, { at: 47, h: 0.42, d: 5.4 }, { at: 83, h: 0.2, d: 3.6 }] : [{ at: 30, h: 0.3, d: 4.8 }, { at: 72, h: 0.22, d: 4 }]} />
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            <motion.p
              className="mt-5 max-w-[42ch] font-serif text-[clamp(1.1rem,2.5vw,1.6rem)] italic leading-[1.25] text-[var(--ah-bone)]/90"
              initial={reduce ? false : { opacity: 0, filter: "blur(8px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.2, delay: 1 }}
            >
              {hero.line}
            </motion.p>

            <motion.div
              className="mt-7 flex flex-col gap-5 xl:flex-row xl:items-center xl:gap-6"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.25 }}
            >
              <div className="flex flex-wrap items-center gap-3 sm:gap-5">
                <a
                  href={hero.cta.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => track(PLOT_EVENTS.requestInvite)}
                  className="group inline-flex min-h-[52px] touch-manipulation items-center justify-center gap-3 bg-[var(--ah-pink)] px-7 py-3.5 text-[12px] font-semibold tracked text-white shadow-[5px_5px_0_0_#fff] transition-transform hover:-translate-x-[2px] hover:-translate-y-[2px]"
                >
                  {hero.cta.label}
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
                <a
                  href={hero.secondary.href}
                  className="group inline-flex min-h-[48px] touch-manipulation items-center justify-center gap-3 border border-[var(--ah-bone)]/60 px-6 py-3 text-[12px] font-semibold tracked text-[var(--ah-bone)] transition-colors hover:bg-[var(--ah-bone)] hover:text-[var(--ah-ink)]"
                >
                  {hero.secondary.label}
                  <span aria-hidden className="transition-transform group-hover:translate-y-1">
                    ↓
                  </span>
                </a>
              </div>

              {/* only what is decided; the rest says what it waits on */}
              <dl className="flex items-stretch gap-3.5 border-l border-[var(--ah-bone)]/30 pl-4 pr-14 sm:gap-5 sm:pl-5 sm:pr-20 xl:ml-2 xl:pr-0">
                <div className="hidden sm:block">
                  <dt className="text-[9px] tracked text-[var(--ah-bone)]/55">ROUTE</dt>
                  <dd className="mt-1 whitespace-nowrap font-display text-[clamp(0.85rem,2vw,1.3rem)] tracking-[0.03em] text-[var(--ah-bone)]">
                    {trip.route[0]} → {trip.route[trip.route.length - 1]}
                  </dd>
                </div>
                <div>
                  <dt className="text-[9px] tracked text-[var(--ah-bone)]/55">WHEN</dt>
                  <dd className="mt-1 whitespace-nowrap font-display text-[clamp(0.85rem,2vw,1.3rem)] tracking-[0.03em] text-[var(--ah-pink)]">{trip.dates.confirmed ? trip.dates.value : trip.dates.pending}</dd>
                </div>
                <div>
                  <dt className="text-[9px] tracked text-[var(--ah-bone)]/55">PRICE</dt>
                  <dd className="mt-1">
                    <a
                      href={preRegisterHref}
                      target="_blank"
                      rel="noreferrer"
                      className="whitespace-nowrap font-display text-[clamp(0.85rem,2vw,1.3rem)] tracking-[0.03em] text-[var(--ah-bone)] underline decoration-[var(--ah-pink)] decoration-2 underline-offset-4 hover:text-[var(--ah-pink)]"
                    >
                      <LivePrice /> ↗
                    </a>
                  </dd>
                </div>
              </dl>
              <Countdown label={hero.countdown} className="hidden xl:block" />
            </motion.div>
          </div>
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 z-10">
          <Wave fill="#0d0709" back="rgba(34,184,204,0.5)" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* the premise                                                         */
/* ------------------------------------------------------------------ */

/**
 * 01 · THE PREMISE — four lines, a fan of the four worlds, and the route.
 *
 * The words sit beside four tilted frames, one per chapter, that fan out as
 * the section arrives and drift at different speeds as you scroll, so the
 * promise ("four worlds") is shown, not just said. Below, the route doubles
 * as the table of contents: four photo cards, each with how the group gets
 * from one to the next written on the join.
 */
const FAN = [
  { r: -9, x: "-4%", y: "8%", z: 1, label: "first drop" },
  { r: 4, x: "30%", y: "0%", z: 2, label: "clear water" },
  { r: -3, x: "6%", y: "46%", z: 3, label: "warm-up" },
  { r: 8, x: "40%", y: "40%", z: 4, label: "full soak" },
] as const;

function WorldFan() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = [useTransform(p, [0, 1], [30, -30]), useTransform(p, [0, 1], [60, -50]), useTransform(p, [0, 1], [20, -40]), useTransform(p, [0, 1], [70, -70])];
  return (
    <div ref={ref} aria-hidden className="relative mx-auto aspect-[1/1] w-full max-w-[520px]">
      {chapters.map((c, i) => {
        const f = FAN[i];
        return (
          <motion.div
            key={c.id}
            className="absolute w-[56%]"
            style={{ left: f.x, top: f.y, zIndex: f.z, y: reduce ? undefined : drift[i] }}
            initial={reduce ? false : { opacity: 0, rotate: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, rotate: f.r, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="bg-white p-1.5 pb-7 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] sm:p-2 sm:pb-9">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Footage slot={c.opener} still sizes="(min-width:1024px) 16vw, 30vw" />
              </div>
              <span className="absolute bottom-1 left-2.5 font-hand text-[0.95rem] leading-none sm:bottom-2 sm:text-[1.2rem]" style={{ color: c.mark === "#FFFFFF" ? "var(--ah-pink)" : c.mark }}>
                {c.name.toLowerCase()} · {f.label}
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export function Premise() {
  const reduce = useCalm();
  return (
    <section id="premise" className="relative overflow-hidden bg-[var(--ah-ink)] px-5 py-24 sm:px-8 sm:py-32 lg:px-14">
      {/* a pink glow behind the fan, and the trip's name, huge and faint */}
      <div aria-hidden className="pointer-events-none absolute -right-[20%] top-[4%] h-[70vmax] w-[70vmax] rounded-full" style={{ background: "radial-gradient(circle, rgba(34,184,204,0.3) 0%, rgba(34,184,204,0.08) 40%, rgba(13,7,9,0) 70%)" }} />
      <div aria-hidden className="pointer-events-none absolute -left-[3vw] top-[38%] select-none whitespace-nowrap font-display text-[34vw] leading-none text-white/[0.03] lg:top-[30%] lg:text-[22vw]">
        SONGKRAN
      </div>
      <div className="grain pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-[1280px]">
        <SectionLabel index={ahIndex("premise")} label={premise.label} color="#ffffff" />
        <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
          <div>
            <MaskLines lines={premise.lines} className="font-serif text-[clamp(2.5rem,7.4vw,6.4rem)] leading-[0.95] tracking-[-0.02em] text-white" />
            <Focus delay={0.3}>
              <p className="mt-8 max-w-[52ch] text-[clamp(1rem,2.1vw,1.15rem)] leading-[1.6] text-white/70">{premise.body}</p>
            </Focus>
            <div className="mt-8">
              <Note className="text-[1.5rem] text-[var(--ah-pink)]" rotate={-4}>
                {premise.scribble}
              </Note>
            </div>
            <Countdown label={hero.countdown} className="mt-10 xl:hidden" />
          </div>
          <WorldFan />
        </div>

        <ol id="journey" className="mt-16 grid grid-cols-2 gap-2 sm:mt-24 sm:gap-3 lg:grid-cols-4" aria-label="The four chapters">
          {chapters.map((c, i) => (
            <motion.li
              key={c.id}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <a href={`#${c.id}`} className="group relative isolate flex aspect-[3/4] flex-col overflow-hidden p-4 sm:aspect-[4/5] sm:p-6">
                <div className="absolute inset-0 -z-10 transition-transform duration-700 group-hover:scale-105">
                  <Footage slot={c.opener} still sizes="(min-width:1024px) 25vw, 50vw" />
                </div>
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/35 to-black/20" />
                <span aria-hidden className="absolute inset-x-0 top-0 h-[4px] origin-left transition-transform duration-500 group-hover:scale-y-[2]" style={{ background: c.tone }} />
                <span className="font-display text-[1.8rem] leading-none text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.5)]">{c.n}</span>
                <span className="mt-auto font-display text-[clamp(1.5rem,3.4vw,2.4rem)] leading-[0.92] text-white">{c.name}</span>
                <span className="mt-2 text-[9px] font-semibold tracked text-[var(--ah-pink-soft)] sm:text-[10px]">{c.when} · {c.light}</span>
                <span className="mt-1 hidden text-[0.85rem] text-white/70 sm:block">{c.mood}</span>
                <span aria-hidden className="absolute bottom-4 right-4 text-white/0 transition-all duration-500 group-hover:text-white sm:bottom-6 sm:right-6">↓</span>
              </a>
            </motion.li>
          ))}
        </ol>
        <div className="mt-5 grid gap-2 text-[10px] tracked text-white/45 sm:grid-cols-3 sm:gap-6">
          {chapters
            .filter((c) => c.next)
            .map((c) => (
              <p key={c.id}>
                <span style={{ color: c.tone }}>{c.name}</span> → {c.next!.to} · <span className="normal-case tracking-normal text-white/55">{c.next!.how}</span>
              </p>
            ))}
        </div>
      </div>
    </section>
  );
}

/** The live price tier. Server HTML shows the first tier; the browser swaps in today's. */
function LivePrice() {
  const [i, setI] = useState(0);
  useEffect(() => setI(liveTier()), []);
  const t = priceTiers[i];
  return (
    <>
      {t.amount} <span className="text-[0.62em] text-[var(--ah-bone)]/70">{t.short}</span>
    </>
  );
}
