"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ahIndex, chapters, contactLine, credits, finalCta, footage, included, liveTier, offer, photos, priceTiers, trip, why } from "@/content/afterhours";
import { PLOT_EVENTS } from "@/lib/analytics";
import { PlotButton, SectionLabel } from "../Bits";
import { Focus, Footage, MaskLines, useCalm } from "../bir/Scenery";
import { WetTitle } from "./Openers";
import { Bubbles, Drop, Droplets } from "./Water";

/**
 * THE CLOSE — after the film, plainly. Included/excluded side by side, five
 * lines of why, then one last frame and the button.
 */

/* ------------------------------------------------------------------ */
/* what's included                                                     */
/* ------------------------------------------------------------------ */

export function Included() {
  const reduce = useCalm();
  return (
    <section id="included" className="relative overflow-hidden bg-[var(--ah-ink)] px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1280px]">
        <SectionLabel index={ahIndex("included")} label={included.label} color="#fbf3e8" />
        <MaskLines lines={[included.headline]} className="mt-8 max-w-[20ch] font-serif text-[clamp(2.3rem,6vw,4.8rem)] leading-[0.98] tracking-[-0.02em] text-[var(--ah-bone)]" />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold tracked text-[var(--ah-pink)]">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--ah-pink)] text-[11px] text-white">✓</span>
              INCLUDED
            </p>
            <dl className="mt-4 border-t border-white/12">
              {included.items.map((it, i) => (
                <motion.div
                  key={it.k}
                  className="grid grid-cols-[2.4rem_1fr] gap-x-3 border-b border-white/12 py-5 sm:grid-cols-[2.6rem_11rem_1fr]"
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.7 }}
                  transition={{ duration: 0.6, delay: i * 0.06 }}
                >
                  <span className="font-display text-[1.05rem] leading-none" style={{ color: chapters[i % chapters.length].tone }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <dt className="text-[11px] font-semibold tracked text-[var(--ah-bone)]">{it.k}</dt>
                  <dd className="col-start-2 mt-1.5 text-[1rem] leading-[1.5] text-[var(--ah-bone)]/65 sm:col-start-3 sm:mt-0">{it.v}</dd>
                </motion.div>
              ))}
            </dl>
          </div>

          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold tracked text-white/50">
              <span className="grid h-5 w-5 place-items-center rounded-full border border-white/40 text-[11px]">×</span>
              NOT INCLUDED
            </p>
            <ul className="mt-4 border-t border-white/12">
              {included.excluded.map((x) => (
                <li key={x} className="border-b border-white/12 py-5 text-[1rem] text-[var(--ah-bone)]/55">
                  {x}
                </li>
              ))}
            </ul>
            {!included.confirmed && <p className="mt-6 font-hand text-[1.35rem] leading-tight text-[var(--ah-pink-soft)]">{included.pending}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* why plot twist                                                      */
/* ------------------------------------------------------------------ */

export function Why() {
  return (
    <section id="why" className="relative overflow-hidden bg-[var(--ah-ink)] px-5 pb-24 sm:px-8 sm:pb-32 lg:px-14">
      {/* the four chapters, as one bar */}
      <div aria-hidden className="mx-auto flex h-[3px] max-w-[1280px]">
        {chapters.map((c) => (
          <span key={c.id} className="flex-1" style={{ background: c.tone }} />
        ))}
      </div>
      <div className="relative mx-auto max-w-[1280px] pt-20 sm:pt-28">
        <SectionLabel index={ahIndex("why")} label={why.label} color="#fbf3e8" />
        <ul className="mt-10">
          {why.lines.map((l, i) => (
            <li key={l.k} className="group border-b border-white/10 py-4 sm:py-5">
              <Focus delay={i * 0.05}>
                <p className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                  <span className="font-display text-[clamp(2rem,6.4vw,5rem)] leading-[0.92] text-[var(--ah-bone)] transition-colors duration-300" style={{ ["--c" as string]: chapters[i % chapters.length].tone }}>
                    <span className="group-hover:text-[var(--c)]">{l.k}</span>
                  </span>
                  <span className="font-serif text-[clamp(1.2rem,2.8vw,2rem)] italic leading-none" style={{ color: chapters[i % chapters.length].tone }}>
                    {l.v}
                  </span>
                </p>
              </Focus>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* the final frame                                                     */
/* ------------------------------------------------------------------ */

export function FinalCta() {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[var(--ah-night)] px-5 py-24 text-center sm:px-8 lg:px-14">
      <div className="absolute inset-0 opacity-50">
        <Footage slot={{ video: footage.splash.file, image: footage.splash.file.replace(".mp4", "-poster.jpg"), alt: "Friends splashing each other in a pool" }} />
      </div>
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(70% 60% at 50% 40%, rgba(10,111,141,0.45) 0%, rgba(5,30,41,0.75) 58%, #05040a 100%)" }} />
      <Bubbles count={20} seed={91} />
      <Droplets count={18} seed={92} />
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="relative flex flex-col items-center">
        <div className="sk-float w-[12vmin] max-w-[90px]">
          <Drop className="h-auto w-full" />
        </div>
        <h2 className="mt-10 font-display text-[clamp(2.6rem,9vw,8rem)] uppercase leading-[0.88]">
          <MaskLines as="p" lines={[finalCta.headline[0]]} className="text-[var(--ah-bone)]" />
          <span className="block">
            <WetTitle text={finalCta.headline[1]} pink />
          </span>
        </h2>
        <Focus delay={0.4}>
          <p className="mx-auto mt-6 max-w-[40ch] font-serif text-[clamp(1.2rem,2.8vw,1.8rem)] italic text-[var(--ah-bone)]/85">{finalCta.sub}</p>
        </Focus>
        <Focus delay={0.5}>
          <div className="sk-glass mx-auto mt-8 flex flex-col items-center gap-1 rounded-[18px] px-6 py-4 sm:flex-row sm:gap-4">
            <span className="rounded-full bg-[var(--ah-pink-hot)] px-3 py-1 font-display text-[1.2rem] tracking-[0.04em] text-white">{offer.short}</span>
            <span className="text-[0.95rem] text-white/90">{offer.line}</span>
          </div>
          <p className="mt-5 text-[12px] font-semibold tracked text-white/80">
            TRIP DATES · {trip.dates.long} · {trip.duration.value}
          </p>
          <PriceLadder />
        </Focus>
        <Focus delay={0.6}>
          <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
            <PlotButton href={finalCta.primary.href} bg="#ff4f87" fg="#ffffff" shadow="#ffffff" event={PLOT_EVENTS.requestInvite}>
              {finalCta.primary.label}
            </PlotButton>
            <a href={finalCta.secondary.href} className="text-[11px] font-semibold tracked text-[var(--ah-bone)]/70 underline decoration-[var(--ah-bone)]/30 underline-offset-[6px] hover:text-[var(--ah-bone)]">
              {finalCta.secondary.label} <span aria-hidden>↑</span>
            </a>
          </div>
        </Focus>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* the credits                                                         */
/* ------------------------------------------------------------------ */

/** CC BY frames are only licensed if author, source and licence are named where they're shown. */
export function PhotoCredits() {
  const all = [...Object.values(photos), ...Object.values(footage)];
  return (
    <section className="bg-[var(--ah-ink)] px-5 py-6 sm:px-8 lg:px-14">
      <details className="group mx-auto max-w-[1280px] text-[#fbf3e8]/45">
        <summary className="cursor-pointer list-none text-[9px] font-semibold tracked hover:text-[#fbf3e8]/70">
          {credits.label} <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">−</span>
        </summary>
        <p className="mt-3 max-w-[80ch] text-[0.7rem] leading-[1.5]">{credits.note}</p>
        <ul className="mt-2 columns-1 gap-8 text-[0.65rem] leading-[1.5] sm:columns-2 lg:columns-3">
          {all.map((c) => (
            <li key={c.file} className="break-inside-avoid">
              <a href={c.source} target="_blank" rel="noreferrer" className="underline decoration-[#fbf3e8]/20 underline-offset-2 hover:text-[#fbf3e8]">
                {c.title}
              </a>{" "}
              — {c.author},{" "}
              <a href={c.licenseUrl} target="_blank" rel="noreferrer" className="underline decoration-[#fbf3e8]/20 underline-offset-2 hover:text-[#fbf3e8]">
                {c.license}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}

/** The three price tiers with their dates; today's is lit, past ones are struck through. */
function PriceLadder() {
  const [live, setLive] = useState(0);
  useEffect(() => setLive(liveTier()), []);
  return (
    <div className="mx-auto mt-4 grid max-w-[640px] grid-cols-3 gap-2 sm:gap-3">
      {priceTiers.map((t, i) => (
        <div
          key={t.amount}
          className={`rounded-[14px] px-2 py-3 text-center sm:px-4 ${i === live ? "bg-[var(--ah-pink-hot)] text-white" : "sk-glass text-white/85"}`}
        >
          <p className="text-[9px] font-bold tracked sm:text-[10px]">{t.when}</p>
          <p className={`mt-1 font-display text-[clamp(1.25rem,4.4vw,2rem)] leading-none tracking-[0.02em] ${i < live ? "line-through opacity-50" : ""}`}>{t.amount}</p>
          <p className="mt-1 text-[10px] font-semibold opacity-80 sm:text-[11px]">{i === live ? "Live now · " + t.note : t.note}</p>
        </div>
      ))}
    </div>
  );
}
