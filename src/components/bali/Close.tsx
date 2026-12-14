"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { contact } from "@/content/site";
import { baliIndex, chapters, contactPrefill, credits, details, faq, finalCta, footage, fromPrice, included, inr, pricing, reserveHref, totalSpots, trip } from "@/content/bali";
import { PLOT_EVENTS } from "@/lib/analytics";
import { PlotButton, SectionLabel } from "../Bits";
import { Focus, Footage, MaskLines, useCalm } from "../bir/Scenery";

const EASE = [0.22, 1, 0.36, 1] as const;
const TIER_TONES = ["#ff4f87", "#ff7a3d", "#fbf4ea"] as const;

/* ------------------------------------------------------------------ */
/* 05 · the details                                                    */
/* ------------------------------------------------------------------ */

export function Details() {
  const reduce = useCalm();
  return (
    <section id="details" className="relative overflow-hidden bg-[var(--bl-sand)] px-5 py-24 text-[var(--bl-ink)] sm:px-8 sm:py-32 lg:px-14">
      <div className="relative mx-auto max-w-[1280px]">
        <SectionLabel index={baliIndex("details")} label={details.label} color="#0c0a0b" />
        <MaskLines lines={[details.headline]} className="mt-8 max-w-[18ch] font-serif text-[clamp(2.3rem,5.6vw,4.6rem)] leading-[0.98] tracking-[-0.02em]" />

        {/* the facts, as a boarding pass */}
        <dl className="mt-12 grid grid-cols-2 overflow-hidden rounded-[14px] border border-black/12 bg-white sm:grid-cols-3 lg:grid-cols-6">
          {details.facts.map((f, i) => (
            <motion.div
              key={f.k}
              className="border-b border-r border-black/10 p-5 sm:p-6 lg:border-b-0"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
            >
              <dt className="flex items-center gap-2 text-[9px] font-semibold tracked text-black/50">
                {i >= 2 && i <= 4 && <span className="h-2 w-2 rounded-full" style={{ background: chapters[i - 2].id === "ubud" ? "#4c8a2b" : chapters[i - 2].id === "gili" ? "#2ec4c4" : "#ff4f87" }} />}
                {f.k}
              </dt>
              <dd className="mt-2 font-display text-[clamp(1.15rem,2.2vw,1.5rem)] uppercase leading-[1.05]">{f.v}</dd>
            </motion.div>
          ))}
        </dl>

        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold tracked text-[#c81e5a]">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--bl-pink)] text-[11px] text-white">✓</span>
              {included.label}
            </p>
            <dl className="mt-4 border-t border-black/12">
              {included.items.map((it, i) => (
                <div key={it.k} className="grid grid-cols-[2.4rem_1fr] gap-x-3 border-b border-black/12 py-5 sm:grid-cols-[2.6rem_11rem_1fr]">
                  <span className="font-display text-[1.05rem] leading-none text-[var(--bl-pink)]">{String(i + 1).padStart(2, "0")}</span>
                  <dt className="text-[11px] font-semibold tracked">{it.k}</dt>
                  <dd className="col-start-2 mt-1.5 text-[1rem] leading-[1.5] text-black/65 sm:col-start-3 sm:mt-0">{it.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold tracked text-black/50">
              <span className="grid h-5 w-5 place-items-center rounded-full border border-black/40 text-[11px]">×</span>
              NOT INCLUDED
            </p>
            <ul className="mt-4 border-t border-black/12">
              {included.excluded.map((x) => (
                <li key={x} className="border-b border-black/12 py-5 text-[1rem] text-black/70">
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.9rem] text-black/50">{included.excludedPending}</p>
            {!included.confirmed && <p className="mt-6 font-hand text-[1.4rem] leading-tight text-[#c81e5a]">{included.pending}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 06 · the price                                                      */
/* ------------------------------------------------------------------ */

/**
 * The price, by booking order. Sixteen seats drawn as three groups (5 / 5 / 6),
 * one per tier, so the structure is understood at a glance. Nothing here
 * claims which seats are gone: that appears only once `pricing.live` /
 * `pricing.spotsLeft` are set in content/bali.ts.
 */
export function Pricing() {
  const reduce = useCalm();
  const live = pricing.live;
  let seat = 0;
  return (
    <section id="price" className="relative overflow-hidden bg-[var(--bl-ink)] px-5 py-24 sm:px-8 sm:py-32 lg:px-14">
      <div aria-hidden className="pointer-events-none absolute -right-[10%] -top-[20%] h-[80vmax] w-[80vmax] rounded-full" style={{ background: "radial-gradient(circle, rgba(255,79,135,0.22) 0%, rgba(255,122,61,0.08) 40%, transparent 68%)" }} />
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1280px]">
        <SectionLabel index={baliIndex("price")} label={pricing.label} color="#fbf4ea" />

        <div className="mt-10 grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
          <div>
            <p className="text-[11px] font-semibold tracked text-[var(--bl-bone)]/60">{live === null ? "FROM" : "NOW"}</p>
            <motion.p
              className="mt-1 font-display text-[clamp(4rem,13vw,9.5rem)] leading-[0.85] text-[var(--bl-bone)]"
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1, ease: EASE }}
            >
              {live === null ? fromPrice() : inr(pricing.tiers[live].amount)}
            </motion.p>
            <p className="mt-3 text-[11px] font-semibold tracked text-[var(--bl-pink)]">
              {trip.duration.value} · {trip.dates.value}
            </p>
            <MaskLines lines={pricing.headline} as="p" className="mt-8 font-serif text-[clamp(1.6rem,3.6vw,2.6rem)] italic leading-[1.08] text-[var(--bl-bone)]" />
            <p className="mt-5 max-w-[44ch] text-[1rem] leading-[1.6] text-[var(--bl-bone)]/65">{pricing.note}</p>
            {pricing.terms && <p className="mt-3 max-w-[44ch] text-[1rem] leading-[1.6] text-[var(--bl-bone)]/80">{pricing.terms}</p>}
            <div className="mt-10">
              <PlotButton href={reserveHref} bg="#ff4f87" fg="#ffffff" shadow="#fbf4ea" event={PLOT_EVENTS.requestInvite}>
                {pricing.cta}
              </PlotButton>
            </div>
            <p className="mt-6 text-[0.9rem] text-[var(--bl-bone)]/55">{pricing.excludesFlights}</p>
          </div>

          <ol className="space-y-3">
            {pricing.tiers.map((t, i) => {
              const past = live !== null && i < live;
              const now = live === i;
              const seats = Array.from({ length: t.spots }, () => seat++);
              return (
                <motion.li
                  key={t.name}
                  className={`relative overflow-hidden rounded-[14px] border p-5 sm:p-7 ${now ? "border-[var(--bl-pink)] bg-[var(--bl-pink)]/10" : "border-white/12 bg-white/[0.03]"}`}
                  initial={reduce ? false : { opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <div>
                      <p className="flex items-center gap-2 text-[10px] font-semibold tracked" style={{ color: TIER_TONES[i] }}>
                        TIER {i + 1} · {t.name}
                        {now && <span className="rounded-full bg-[var(--bl-pink)] px-2 py-0.5 text-white">BOOKING NOW</span>}
                      </p>
                      <p className={`mt-2 font-display text-[clamp(2.2rem,5vw,3.4rem)] leading-none text-[var(--bl-bone)] ${past ? "line-through opacity-40" : ""}`}>{inr(t.amount)}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5" aria-label={`${t.spots} spots`}>
                      {seats.map((s) => (
                        <motion.span
                          key={s}
                          className="block h-4 w-4 rounded-full border-2 sm:h-5 sm:w-5"
                          style={{ borderColor: TIER_TONES[i], background: past ? "transparent" : `${TIER_TONES[i]}33` }}
                          initial={reduce ? false : { scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ type: "spring", stiffness: 380, damping: 18, delay: 0.3 + s * 0.035 }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.li>
              );
            })}
            <li className="flex items-center justify-between px-1 pt-2 text-[10px] tracked text-[var(--bl-bone)]/45">
              <span>{totalSpots()} SPOTS IN ALL</span>
              {pricing.spotsLeft !== null && <span className="text-[var(--bl-pink)]">{pricing.spotsLeft} LEFT</span>}
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 07 · FAQ                                                            */
/* ------------------------------------------------------------------ */

export function Faq() {
  const reduce = useCalm();
  const [open, setOpen] = useState<number | null>(0);
  const wa = contact.whatsappNumber.replace(/[^\d]/g, "");
  const askHref = wa ? `https://wa.me/${wa}?text=${encodeURIComponent(contactPrefill)}` : reserveHref;

  return (
    <section id="faq" className="relative overflow-hidden bg-[var(--bl-night)] px-5 py-24 sm:px-8 sm:py-32 lg:px-14">
      <div className="relative mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <SectionLabel index={baliIndex("faq")} label={faq.label} color="#fbf4ea" />
          <MaskLines lines={[faq.title]} className="mt-8 font-serif text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.96] tracking-[-0.02em] text-[var(--bl-bone)]" />
          <p className="mt-6 max-w-[34ch] text-[1rem] leading-[1.6] text-[var(--bl-bone)]/60">
            Something else?{" "}
            <a href={askHref} target={wa ? "_blank" : undefined} rel="noreferrer" className="text-[var(--bl-bone)] underline decoration-[var(--bl-pink)] decoration-2 underline-offset-4 hover:text-[var(--bl-pink)]">
              Ask us directly
            </a>
            .
          </p>
        </div>

        <ul className="border-t border-white/12">
          {faq.items.map((it, i) => {
            const isOpen = open === i;
            return (
              <li key={it.q} className="border-b border-white/12">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`bl-faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full touch-manipulation items-center justify-between gap-6 py-5 text-left sm:py-6"
                  >
                    <span className={`font-display text-[clamp(1.15rem,2.6vw,1.6rem)] uppercase leading-[1.1] transition-colors ${isOpen ? "text-[var(--bl-pink)]" : "text-[var(--bl-bone)] group-hover:text-[var(--bl-pink)]"}`}>{it.q}</span>
                    <motion.span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/25 text-[16px] text-white/80" animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }}>
                      +
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`bl-faq-${i}`}
                      role="region"
                      className="overflow-hidden"
                      initial={reduce ? { height: "auto" } : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { height: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
                    >
                      {it.answer ? (
                        <p className="max-w-[60ch] pb-6 pr-10 text-[1rem] leading-[1.65] text-[var(--bl-bone)]/72">{it.answer}</p>
                      ) : (
                        <p className="max-w-[60ch] pb-6 pr-10 text-[1rem] leading-[1.65] text-[var(--bl-bone)]/60">
                          <span className="mr-2 inline-block rounded-full border border-[var(--bl-sunset)]/60 px-2 py-0.5 align-middle text-[9px] font-semibold tracked text-[var(--bl-sunset)]">BEING CONFIRMED</span>
                          {faq.pending}{" "}
                          <a href={askHref} target={wa ? "_blank" : undefined} rel="noreferrer" className="text-[var(--bl-bone)] underline decoration-[var(--bl-pink)] underline-offset-4">
                            Ask now →
                          </a>
                        </p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* the final frame                                                     */
/* ------------------------------------------------------------------ */

/**
 * The end credits. Kelingking at sunset, full bleed; the line arrives in two
 * beats, the CTA last. The picture rises slower than the words.
 */
export function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(p, [0, 1], ["-12%", "8%"]);
  const scale = useTransform(p, [0, 0.6], [1.2, 1]);
  return (
    <section ref={ref} className="relative flex min-h-[110svh] flex-col items-center justify-center overflow-hidden bg-[var(--bl-night)] px-5 py-28 text-center sm:px-8 lg:px-14">
      <motion.div className="absolute inset-[-12%_0]" style={reduce ? undefined : { y, scale }}>
        <Footage slot={finalCta.slot} sizes="100vw" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(80% 70% at 50% 50%, rgba(7,6,7,0.35) 0%, rgba(7,6,7,0.78) 70%, #070607 100%)" }} />
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="relative flex flex-col items-center">
        <p className="text-[10px] font-semibold tracked text-[var(--bl-pink)] sm:text-[11px]">BALI · {trip.dates.value}</p>
        <h2 className="mt-6 font-display text-[clamp(2.6rem,8.6vw,7.6rem)] uppercase leading-[0.88] text-[var(--bl-bone)]">
          <MaskLines as="p" lines={finalCta.headline} />
        </h2>
        <Focus delay={0.4}>
          <p className="mx-auto mt-7 max-w-[30ch] font-serif text-[clamp(1.4rem,3.4vw,2.4rem)] italic text-[var(--bl-bone)]/90">{finalCta.sub}</p>
        </Focus>
        <Focus delay={0.55}>
          <p className="mt-6 text-[11px] font-semibold tracked text-white/70">
            {trip.duration.value} · FROM {fromPrice()}
          </p>
        </Focus>
        <Focus delay={0.65}>
          <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
            <PlotButton href={finalCta.primary.href} bg="#ff4f87" fg="#ffffff" shadow="#fbf4ea" event={PLOT_EVENTS.requestInvite} className="!px-6 !text-[13px] sm:!px-8 sm:!text-[15px]">
              {finalCta.primary.label}
            </PlotButton>
            <a href={finalCta.secondary.href} className="hidden text-[11px] font-semibold tracked text-[var(--bl-bone)]/70 underline decoration-[var(--bl-bone)]/30 underline-offset-[6px] hover:text-[var(--bl-bone)] sm:inline">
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

export function PhotoCredits() {
  const all = Object.values(footage);
  return (
    <section className="bg-[var(--bl-ink)] px-5 py-6 sm:px-8 lg:px-14">
      <details className="group mx-auto max-w-[1280px] text-[#fbf4ea]/45">
        <summary className="cursor-pointer list-none text-[9px] font-semibold tracked hover:text-[#fbf4ea]/70">
          {credits.label} <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">−</span>
        </summary>
        <p className="mt-3 max-w-[80ch] text-[0.7rem] leading-[1.5]">{credits.note}</p>
        <ul className="mt-2 columns-1 gap-8 text-[0.65rem] leading-[1.5] sm:columns-2 lg:columns-3">
          {all.map((c) => (
            <li key={c.file} className="break-inside-avoid">
              <a href={c.source} target="_blank" rel="noreferrer" className="underline decoration-[#fbf4ea]/20 underline-offset-2 hover:text-[#fbf4ea]">
                {c.title}
              </a>{" "}
              — {c.author}, {c.place ? "filmed there" : "mood"},{" "}
              <a href={c.licenseUrl} target="_blank" rel="noreferrer" className="underline decoration-[#fbf4ea]/20 underline-offset-2 hover:text-[#fbf4ea]">
                {c.license}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
