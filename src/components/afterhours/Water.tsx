"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, type MotionValue } from "framer-motion";
import { offer, trip } from "@/content/afterhours";
import { useCalm } from "../bir/Scenery";

/**
 * SONGKRAN — the water kit. Every wet thing on the page lives here, so the
 * doors and chapters only compose them:
 *
 *   Droplets      water on the lens: beads of glass that catch the light and,
 *                 now and then, run down the screen
 *   Bubbles       rising through underwater scenes
 *   Caustics      the moving net of light on a pool floor
 *   Wave          an animated wave edge between sections
 *   SplashLayer   tap/click anywhere: a ripple and a spray of drops
 *   Countdown     days, hours, minutes to the first day
 *   OfferRibbon   the launch offer, always moving
 *   Drop          one teardrop, drawn in SVG
 *
 * Brand colours only: pink and white, the water is light, not blue paint.
 * Everything still and calm under reduced motion.
 */

/* a seeded random, so server and client draw the same drops */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/* ------------------------------------------------------------------ */
/* droplets on the lens                                                */
/* ------------------------------------------------------------------ */

type Bead = { x: number; y: number; r: number; run: boolean; d: number; delay: number };

export function Droplets({ count = 26, seed = 7, opacity, className = "" }: { count?: number; seed?: number; opacity?: MotionValue<number> | number; className?: string }) {
  const reduce = useCalm();
  const beads = useMemo<Bead[]>(() => {
    const r = rng(seed);
    return Array.from({ length: count }, () => ({
      x: r() * 100,
      y: r() * 92,
      r: 4 + r() * r() * 26,
      run: r() > 0.72,
      d: 5 + r() * 7,
      delay: r() * -12,
    }));
  }, [count, seed]);

  return (
    <motion.div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} style={{ opacity }}>
      {beads.map((b, i) => (
        <span
          key={i}
          className={`sk-bead absolute ${b.run && !reduce ? "sk-run" : ""}`}
          style={{ left: `${b.x}%`, top: `${b.y}%`, width: b.r * 2, height: b.r * 2.2, ["--d" as string]: `${b.d}s`, animationDelay: `${b.delay}s` }}
        />
      ))}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* bubbles                                                             */
/* ------------------------------------------------------------------ */

export function Bubbles({ count = 22, seed = 3, className = "", opacity }: { count?: number; seed?: number; className?: string; opacity?: MotionValue<number> | number }) {
  const reduce = useCalm();
  const list = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: count }, () => ({ x: r() * 100, s: 4 + r() * 18, d: 5 + r() * 8, delay: r() * -14, sway: (r() - 0.5) * 60 }));
  }, [count, seed]);
  if (reduce) return null;
  return (
    <motion.div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} style={{ opacity }}>
      {list.map((b, i) => (
        <span
          key={i}
          className="sk-bubble absolute bottom-[-40px] rounded-full"
          style={{ left: `${b.x}%`, width: b.s, height: b.s, ["--d" as string]: `${b.d}s`, ["--sway" as string]: `${b.sway}px`, animationDelay: `${b.delay}s` }}
        />
      ))}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* caustics                                                            */
/* ------------------------------------------------------------------ */

export function Caustics({ className = "", opacity }: { className?: string; opacity?: MotionValue<number> | number }) {
  return <motion.div aria-hidden className={`sk-caustics pointer-events-none absolute inset-0 ${className}`} style={{ opacity }} />;
}

/* ------------------------------------------------------------------ */
/* the wave edge                                                       */
/* ------------------------------------------------------------------ */

const WAVE_A = "M0 40 C 150 10 300 70 450 40 S 750 10 900 40 S 1200 70 1350 40 S 1650 10 1800 40 V 80 H 0 Z";
const WAVE_B = "M0 50 C 160 25 290 75 450 50 S 760 20 900 50 S 1190 78 1350 50 S 1660 22 1800 50 V 80 H 0 Z";

/** A two-layer animated wave. `fill` is the colour of the section it leads into. */
export function Wave({ fill, back = "rgba(255,179,204,0.55)", flip = false, className = "" }: { fill: string; back?: string; flip?: boolean; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none relative h-[46px] w-full overflow-hidden sm:h-[70px] ${className}`} style={{ transform: flip ? "scaleY(-1)" : undefined }}>
      <svg viewBox="0 0 900 80" preserveAspectRatio="none" className="sk-wave-b absolute bottom-0 left-0 h-full w-[200%]">
        <path d={WAVE_B} fill={back} />
      </svg>
      <svg viewBox="0 0 900 80" preserveAspectRatio="none" className="sk-wave-a absolute bottom-0 left-0 h-full w-[200%]">
        <path d={WAVE_A} fill={fill} />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* one teardrop                                                        */
/* ------------------------------------------------------------------ */

export function Drop({ className = "", glow = true }: { className?: string; glow?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 60 84" className={className} style={glow ? { filter: "drop-shadow(0 0 18px rgba(255,179,204,0.7))" } : undefined}>
      <defs>
        <radialGradient id="sk-drop" cx="38%" cy="62%" r="65%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#ffd6e4" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ff4f87" stopOpacity="0.85" />
        </radialGradient>
      </defs>
      <path d="M30 2 C 30 2 4 38 4 55 A 26 26 0 0 0 56 55 C 56 38 30 2 30 2 Z" fill="url(#sk-drop)" stroke="#fff" strokeOpacity="0.8" strokeWidth="1.5" />
      <ellipse cx="20" cy="52" rx="5" ry="9" fill="#fff" opacity="0.85" transform="rotate(18 20 52)" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* splash on tap                                                       */
/* ------------------------------------------------------------------ */

type Hit = { id: number; x: number; y: number; drops: { a: number; d: number; s: number }[] };

/**
 * Tap or click anywhere: a ring of water spreads and a spray of drops flies
 * out. Decorative, aria-hidden, never blocks a click (pointer-events: none),
 * capped at six splashes at once, off under reduced motion.
 */
export function SplashLayer() {
  const reduce = useCalm();
  const [hits, setHits] = useState<Hit[]>([]);
  const n = useRef(0);

  useEffect(() => {
    if (reduce) return;
    const onDown = (e: PointerEvent) => {
      const id = ++n.current;
      const r = rng(id * 17 + 3);
      const drops = Array.from({ length: 9 }, (_, i) => ({ a: (i / 9) * 360 + r() * 30, d: 40 + r() * 70, s: 4 + r() * 8 }));
      setHits((h) => [...h.slice(-5), { id, x: e.clientX, y: e.clientY, drops }]);
      window.setTimeout(() => setHits((h) => h.filter((k) => k.id !== id)), 900);
    };
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onDown);
  }, [reduce]);

  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60]">
      {hits.map((h) => (
        <span key={h.id} className="absolute" style={{ left: h.x, top: h.y }}>
          <span className="sk-ring absolute" />
          <span className="sk-ring sk-ring-2 absolute" />
          {h.drops.map((d, i) => (
            <span
              key={i}
              className="sk-spray absolute rounded-full"
              style={{ width: d.s, height: d.s, ["--tx" as string]: `${Math.cos((d.a * Math.PI) / 180) * d.d}px`, ["--ty" as string]: `${Math.sin((d.a * Math.PI) / 180) * d.d - 20}px` }}
            />
          ))}
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* countdown                                                           */
/* ------------------------------------------------------------------ */

export function Countdown({ label, className = "" }: { label: string; className?: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(t);
  }, []);
  const start = new Date(trip.starts).getTime();
  const left = now === null ? null : Math.max(0, start - now);
  const parts =
    left === null
      ? [
          ["--", "DAYS"],
          ["--", "HRS"],
          ["--", "MIN"],
        ]
      : [
          [String(Math.floor(left / 864e5)), "DAYS"],
          [String(Math.floor((left / 36e5) % 24)).padStart(2, "0"), "HRS"],
          [String(Math.floor((left / 6e4) % 60)).padStart(2, "0"), "MIN"],
        ];
  return (
    <div className={className}>
      <p className="text-[9px] font-semibold tracked text-white/65 sm:text-[10px]">{label}</p>
      <div className="mt-1.5 flex items-end gap-1.5" aria-live="off">
        {parts.map(([v, k], i) => (
          <span key={k} className="flex items-end gap-1.5">
            {i > 0 && <span className="pb-[0.35em] font-display text-[1.1rem] text-[var(--ah-pink)]">:</span>}
            <span className="flex flex-col items-center">
              <span className="sk-glass min-w-[2.6rem] rounded-[10px] px-2 py-1 text-center font-display text-[clamp(1.4rem,3vw,2rem)] leading-none tabular-nums text-white">{v}</span>
              <span className="mt-1 text-[8px] font-semibold tracked text-white/55">{k}</span>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* the offer ribbon                                                    */
/* ------------------------------------------------------------------ */

export function OfferRibbon({ tilt = -1.6 }: { tilt?: number }) {
  const items = offer.ribbon;
  return (
    <div className="relative z-10 -my-6 overflow-hidden py-6" aria-label={offer.line}>
      <div aria-hidden className="relative -mx-6 overflow-hidden bg-[var(--ah-pink-hot)] py-3 text-white shadow-[0_12px_40px_-12px_rgba(255,46,138,0.8)]" style={{ transform: `rotate(${tilt}deg)` }}>
        <div className="ah-marquee flex w-max whitespace-nowrap font-display text-[clamp(1.1rem,2.6vw,1.8rem)] tracking-[0.04em]">
          {[0, 1].map((k) => (
            <span key={k} className="flex">
              {[...items, ...items, ...items].map((s, i) => (
                <span key={`${k}-${i}`} className="flex items-center px-5">
                  {s}
                  <svg viewBox="0 0 60 84" className="ml-10 h-[0.9em] w-auto">
                    <path d="M30 2 C 30 2 4 38 4 55 A 26 26 0 0 0 56 55 C 56 38 30 2 30 2 Z" fill="#fff" />
                  </svg>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
