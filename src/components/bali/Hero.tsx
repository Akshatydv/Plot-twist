"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { brand } from "@/content/site";
import { fromPrice, hero, trip } from "@/content/bali";
import { PLOT_EVENTS, track } from "@/lib/analytics";
import { JourneyMenu } from "../JourneyMenu";
import { useCalm } from "../bir/Scenery";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * THE FILM. Two cuts of one montage, wide and tall. The poster is painted
 * first (it is the LCP) and stays underneath: the clip fades in over it only
 * once it is actually playing, so a slow network, a failed file or reduced
 * motion all leave a finished frame rather than a black box.
 */
function HeroFilm({ reduce }: { reduce: boolean }) {
  const v = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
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
        <video
          ref={v}
          key={src}
          src={src}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          aria-hidden
          onPlaying={() => setPlaying(true)}
          onError={() => setSrc(null)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ${playing ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </>
  );
}

/**
 * 00 · THE OPENING TITLES.
 *
 * Built like the first minute of a travel film: the montage plays, the
 * letters of BALI rise one by one out of a mask, the tagline types in under
 * them, and as you scroll away the camera pushes in and the frame fades to
 * ink, so the introduction arrives on a clean cut.
 */
export function BaliHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(p, [0, 1], [1, 1.18]);
  const dark = useTransform(p, [0.25, 1], [0, 0.92]);
  const textY = useTransform(p, [0, 0.6], [0, -90]);
  const textO = useTransform(p, [0.1, 0.55], [1, 0]);
  const m = <T,>(v: T) => (reduce ? undefined : v);

  return (
    <section id="top" ref={ref} className={reduce ? "relative h-[100svh]" : "relative h-[150svh]"}>
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[var(--bl-ink)]">
        <motion.div className="absolute inset-0" style={{ scale: m(scale) }}>
          <HeroFilm reduce={reduce} />
        </motion.div>
        {/* legibility: dark at the foot where the words are, a little at the top for the menu */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(8,6,7,0.92) 0%, rgba(8,6,7,0.45) 38%, rgba(8,6,7,0) 62%), linear-gradient(to bottom, rgba(8,6,7,0.55), transparent 24%)" }}
        />
        <div className="grain pointer-events-none absolute inset-0" />
        {!reduce && <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-[var(--bl-ink)]" style={{ opacity: dark }} />}

        <motion.div className="relative z-10 flex h-full flex-col px-5 pb-8 pt-5 sm:px-8 sm:pb-10 sm:pt-6 lg:px-14" style={{ y: m(textY), opacity: m(textO) }}>
          <header className="flex items-start justify-between gap-4">
            <JourneyMenu tone="night" />
            <div className="hidden pt-2 text-right text-[10px] tracked text-[var(--bl-bone)]/75 sm:block sm:text-[11px]">
              {brand.metaNav.join("  /  ")}
              <div className="mt-2 font-hand text-lg normal-case tracking-normal text-[var(--bl-bone)]/65 sm:text-xl">{brand.instagram}</div>
            </div>
          </header>

          <div className="mt-auto sm:pr-10 lg:pr-14">
            <motion.p
              className="flex items-center gap-3 text-[10px] font-semibold tracked text-[var(--bl-pink)] sm:text-[11px]"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              <span className="h-px w-8 bg-current" aria-hidden />
              {hero.kicker} · {trip.duration.value}
            </motion.p>

            <h1 className="mt-3 font-display uppercase text-[var(--bl-bone)]">
              <span className="sr-only">
                {trip.name}: {trip.tagline.join(" ")}
              </span>
              {/* the name, letter by letter */}
              <span aria-hidden className="flex text-[clamp(5rem,min(34vw,30svh),22rem)] leading-[0.8] tracking-[-0.01em]">
                {trip.name.split("").map((ch, i) => (
                  <span key={i} className="block overflow-hidden pb-[0.02em]">
                    <motion.span
                      className="block"
                      initial={reduce ? false : { y: "102%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 1.25, delay: 0.3 + i * 0.09, ease: EASE }}
                    >
                      {ch}
                    </motion.span>
                  </span>
                ))}
              </span>
              <span aria-hidden className="mt-3 block text-[clamp(1.35rem,4.2vw,3.3rem)] leading-[0.95] tracking-[0.02em] sm:mt-4">
                {trip.tagline.map((line, i) => (
                  <span key={line} className="block overflow-hidden">
                    <motion.span
                      className={`block ${i === 1 ? "text-[var(--bl-pink)]" : ""}`}
                      initial={reduce ? false : { y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 1, delay: 0.85 + i * 0.12, ease: EASE }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10">
              <div>
                <motion.p
                  className="max-w-[44ch] font-serif text-[clamp(1.1rem,2.3vw,1.55rem)] italic leading-[1.28] text-[var(--bl-bone)]/90"
                  initial={reduce ? false : { opacity: 0, filter: "blur(8px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 1.2, delay: 1.2 }}
                >
                  “{hero.line}”
                </motion.p>
                <motion.div
                  className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4"
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 1.4 }}
                >
                  <a
                    href={hero.primary.href}
                    className="group inline-flex min-h-[52px] touch-manipulation items-center justify-center gap-3 bg-[var(--bl-pink)] px-6 py-3.5 text-[12px] font-semibold tracked text-white shadow-[5px_5px_0_0_#fbf4ea] transition-transform hover:-translate-x-[2px] hover:-translate-y-[2px] sm:px-7"
                  >
                    {hero.primary.label}
                    <span aria-hidden className="transition-transform group-hover:translate-y-1">
                      ↓
                    </span>
                  </a>
                  <a
                    href={hero.secondary.href}
                    onClick={() => track(PLOT_EVENTS.requestInvite)}
                    className="group inline-flex min-h-[52px] touch-manipulation items-center justify-center gap-3 border border-[var(--bl-bone)]/60 px-6 py-3 text-[12px] font-semibold tracked text-[var(--bl-bone)] backdrop-blur-[2px] transition-colors hover:bg-[var(--bl-bone)] hover:text-[var(--bl-ink)]"
                  >
                    {hero.secondary.label}
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </motion.div>
              </div>

              {/* the facts, as a film's title card would list them */}
              <motion.dl
                className="grid grid-cols-3 gap-4 border-t border-[var(--bl-bone)]/25 pt-4 sm:gap-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.6 }}
              >
                {[
                  { k: "WHEN", v: trip.dates.short, c: "text-[var(--bl-pink)]" },
                  { k: "LENGTH", v: "7N · 8D", c: "" },
                  { k: "FROM", v: fromPrice(), c: "" },
                ].map((f) => (
                  <div key={f.k}>
                    <dt className="text-[9px] tracked text-[var(--bl-bone)]/55">{f.k}</dt>
                    <dd className={`mt-1 whitespace-nowrap font-display text-[clamp(1rem,2.4vw,1.45rem)] tracking-[0.03em] ${f.c}`}>{f.v}</dd>
                  </div>
                ))}
              </motion.dl>
            </div>
          </div>
        </motion.div>

        {/* scroll cue */}
        <a
          href={hero.primary.href}
          aria-label="Scroll to the story"
          className="absolute bottom-8 right-5 z-10 hidden flex-col items-center gap-3 text-[9px] font-semibold tracked text-[var(--bl-bone)]/70 [writing-mode:vertical-rl] hover:text-[var(--bl-bone)] sm:flex sm:right-8 lg:right-14"
        >
          {hero.scroll}
          <span className="relative block h-14 w-px overflow-hidden bg-[var(--bl-bone)]/25">
            <span className="bl-cue absolute inset-x-0 top-0 block h-5 bg-[var(--bl-bone)]" />
          </span>
        </a>
      </div>
    </section>
  );
}
