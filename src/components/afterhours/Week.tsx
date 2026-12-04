"use client";

import { motion } from "framer-motion";
import { week } from "@/content/afterhours";
import { useCalm } from "../bir/Scenery";

/**
 * The schematic route map, used in the itinerary header (Itinerary.tsx).
 *
 * The trip crosses the peninsula twice, so the map draws it as five legs in
 * order: Krabi out to Samui across the top, the hop to Koh Phangan for the
 * full moon, back to Krabi along the bottom, the Phi Phi day out and back,
 * and the road to Phuket. Each stop carries its dates. Schematic only:
 * places sit on the right sides of the right seas, distances are not to scale.
 */

type Stop = { x: number; y: number; label: string; when: string; fill: string; lx: number; ly: number; anchor: "start" | "middle" | "end"; glow?: boolean };
const STOPS: Stop[] = [
  { x: 196, y: 190, label: "KRABI", when: "20 · 23–24", fill: "#2b0f1c", lx: 208, ly: 214, anchor: "start" },
  { x: 320, y: 130, label: "KOH SAMUI", when: "21–22", fill: "#ffb3cc", lx: 352, ly: 152, anchor: "middle" },
  { x: 316, y: 92, label: "KOH PHANGAN", when: "22 · FULL MOON", fill: "#ff2e8a", lx: 300, ly: 80, anchor: "end", glow: true },
  { x: 160, y: 246, label: "PHI PHI", when: "24", fill: "#ffffff", lx: 148, ly: 266, anchor: "end" },
  { x: 122, y: 204, label: "PHUKET", when: "25–26", fill: "#ff4f87", lx: 106, ly: 200, anchor: "end" },
];

/** The legs, in the order they happen. */
const LEGS = [
  "M196 190 Q246 118 318 130", // 21 · Krabi → Samui (road + ferry)
  "M322 126 Q338 110 318 96", // 22 · across to Koh Phangan for the night
  "M318 140 Q300 206 202 199", // 23 · Samui → Krabi
  "M194 194 Q166 210 160 244", // 24 · Phi Phi and back
  "M192 192 Q150 184 126 204", // 25 · road to Phuket
];

const LAND = "M150 0 L300 0 L292 40 L268 78 L252 118 L240 150 L226 190 L214 240 L206 300 L188 300 L196 250 L192 210 L182 170 L170 120 L158 70 Z";
const SHORE = { fill: "#ffe4ee", stroke: "#08070b", strokeOpacity: 0.15 } as const;

export function RouteMap() {
  const reduce = useCalm();
  return (
    <figure className="relative">
      <svg
        viewBox="0 0 400 300"
        className="h-auto w-full"
        role="img"
        aria-label="Route: arrive in Krabi on the 20th, road and ferry to Koh Samui on the 21st, across to Koh Phangan for the Full Moon Party on the 22nd, back to Krabi on the 23rd, a Phi Phi tour on the 24th, road to Phuket on the 25th, home on the 26th"
      >
        <rect width="400" height="300" fill="#ffffff" />
        <path d={LAND} {...SHORE} />
        {/* the islands get land */}
        <ellipse cx="118" cy="200" rx="12" ry="20" {...SHORE} />
        <ellipse cx="160" cy="246" rx="6" ry="4" {...SHORE} />
        <ellipse cx="320" cy="130" rx="14" ry="11" {...SHORE} />
        <ellipse cx="316" cy="92" rx="10" ry="8" {...SHORE} />
        <text x="40" y="150" fontSize="9" letterSpacing="2.5" fill="#c81e5a" opacity="0.7">
          {week.map.seas.west}
        </text>
        <text x="340" y="250" fontSize="9" letterSpacing="2.5" fill="#c81e5a" opacity="0.7" textAnchor="middle">
          {week.map.seas.east}
        </text>

        {LEGS.map((d, i) => (
          <g key={d}>
            <path d={d} fill="none" stroke="#08070b" strokeOpacity="0.1" strokeWidth="3" />
            <motion.path
              d={d}
              fill="none"
              stroke={i === 1 ? "#ff2e8a" : "#08070b"}
              strokeWidth="2"
              strokeDasharray="5 5"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.7, ease: [0.65, 0, 0.35, 1] }}
            />
          </g>
        ))}

        {STOPS.map((s, i) => (
          <motion.g
            key={s.label}
            initial={reduce ? false : { opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: 0.1 + i * 0.7 }}
            style={{ transformOrigin: `${s.x}px ${s.y}px` }}
          >
            {s.glow && <circle cx={s.x} cy={s.y} r="13" fill="#ff2e8a" opacity="0.22" />}
            <circle cx={s.x} cy={s.y} r="6.5" fill={s.fill} stroke="#08070b" strokeWidth="1.5" />
            <text x={s.lx} y={s.ly} fontSize="11" fontWeight="700" letterSpacing="1.5" fill="#08070b" textAnchor={s.anchor}>
              {s.label}
            </text>
            <text x={s.lx} y={s.ly + 11} fontSize="8" fontWeight="700" letterSpacing="1.2" fill="#c81e5a" textAnchor={s.anchor}>
              {s.when}
            </text>
          </motion.g>
        ))}
      </svg>
      <figcaption className="mt-2 text-[10px] tracked text-[#08070b]/45">{week.map.note}</figcaption>
    </figure>
  );
}
