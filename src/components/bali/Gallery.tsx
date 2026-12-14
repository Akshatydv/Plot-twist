"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { baliIndex, gallery } from "@/content/bali";
import { SectionLabel } from "../Bits";
import { Footage, MaskLines, useCalm } from "../bir/Scenery";

const RATIO = { wide: "aspect-[16/10]", tall: "aspect-[3/4]", square: "aspect-square" } as const;
type Frame = (typeof gallery.frames)[number];

/**
 * 04 · THE MOOD BOARD. Not a grid of identical cards: three columns of mixed
 * shapes, each column sliding at its own speed so the wall shifts as you pass
 * it. Frames are stills (twelve decoders at once would be cruel to a phone);
 * on desktop the one under the pointer plays.
 */
function Tile({ f, i }: { f: Frame; i: number }) {
  const reduce = useCalm();
  const [hover, setHover] = useState(false);
  return (
    <motion.figure
      className={`group relative overflow-hidden rounded-[4px] ${RATIO[f.size]}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]">
        <Footage slot={f.slot} still={!hover} sizes="(min-width:1024px) 33vw, 50vw" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
      <figcaption className="absolute bottom-3 left-3 text-[9px] font-semibold tracked text-white sm:bottom-4 sm:left-4 sm:text-[10px]">{f.tag}</figcaption>
    </motion.figure>
  );
}

function Column({ frames, start, y }: { frames: Frame[]; start: number; y?: MotionValue<string> }) {
  return (
    <motion.div className="flex flex-col gap-2 sm:gap-3" style={{ y }}>
      {frames.map((f, k) => (
        <Tile key={f.slot.alt} f={f} i={start + k} />
      ))}
    </motion.div>
  );
}

export function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const ys = [useTransform(p, [0, 1], ["4%", "-4%"]), useTransform(p, [0, 1], ["12%", "-10%"]), useTransform(p, [0, 1], ["0%", "-8%"])];

  const three: Frame[][] = [[], [], []];
  const two: Frame[][] = [[], []];
  gallery.frames.forEach((f, i) => {
    three[i % 3].push(f);
    two[i % 2].push(f);
  });

  return (
    <section id="gallery" ref={ref} className="relative overflow-hidden bg-[var(--bl-night)] px-3 py-24 sm:px-8 sm:py-32 lg:px-14">
      <div className="relative mx-auto max-w-[1280px]">
        <div className="px-2 sm:px-0">
          <SectionLabel index={baliIndex("gallery")} label={gallery.label} color="#fbf4ea" />
          <MaskLines lines={gallery.title} className="mt-8 font-display text-[clamp(2.6rem,7vw,5.8rem)] uppercase leading-[0.9] text-[var(--bl-bone)]" />
        </div>

        <div className="mt-14 grid grid-cols-2 gap-2 sm:gap-3 lg:hidden">
          {two.map((col, c) => (
            <Column key={c} frames={col} start={c} />
          ))}
        </div>
        <div className="mt-16 hidden grid-cols-3 gap-3 lg:grid">
          {three.map((col, c) => (
            <Column key={c} frames={col} start={c} y={reduce ? undefined : ys[c]} />
          ))}
        </div>

        <p className="mt-16 max-w-[70ch] px-2 text-[0.8rem] leading-[1.5] text-[var(--bl-bone)]/45 sm:px-0">{gallery.note}</p>
      </div>
    </section>
  );
}
