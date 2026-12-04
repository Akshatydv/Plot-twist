# Journey 5 — Thailand: The After Hours Club

`/journey/thailand` (short link `/thailand`) · `pageVariant: "afterhours"` ·
components in `src/components/afterhours/`, every word in `src/content/afterhours.ts`.

## 1. The idea

Sri Lanka is a trailer in seven worlds, and it proved two things: the
cinematic grammar works, and seven worlds plus reels inside each one is too
long. On a phone it runs to about 80 screens, and the itinerary is spread
across all of them.

Thailand keeps the grammar and cuts the length to about 28 screens. **Four
chapters, four doors.** Every door is a *world transition*: it starts inside
the world you are leaving, the camera moves through something, and it ends
inside the next one.

| | chapter | light | body ground | door (Openers.tsx) |
| --- | --- | --- | --- | --- |
| 01 | PHUKET | golden hour | pink + white | **Through the letters** (`LettersDoor`): black, the bridge line, then the island seen only through P-H-U-K-E-T; the letters grow 34× and you fly through them into the sunset |
| 02 | PHI PHI | full sun | white + pink | **Leave the party** (`PostcardDoor`): Phuket's pool party shrinks into a white-framed postcard ("wish you were here · phuket") and drifts off; the camera drops from height onto the Phi Phi aerial |
| 03 | KRABI | last light | dusk + white | **Through the cliffs** (`CliffDoor`): two pink-rimmed rock walls part and rush past, mist tears open, the Railay aerial pulls into focus |
| 04 | FULL MOON | after hours | black + neon | **Lights out** (`MoonDoor`): Krabi's sunset sinks, stars come out, the moon rises, one white strobe hit, the title lights as pink/white neon, the party fades in |

Each door is used exactly once. After it comes one screen of content: a line,
three to five experiences, two or three frames, and where the group goes next.
Every chapter body has its own layout so none reads like a repeat.

**Colour is brand only**: pink (`#ff4f87`, plus soft `#ffb3cc`, hot `#ff2e8a`,
deep `#c81e5a`), white, and the brand dusk/ink/black grounds. The `.ah` tokens
in `globals.css` hold nothing else.

The moon is the thread from the finale on: it rises in the last door and
frames the closing CTA.

## 2. The rhythm

```
hero (film)                   160svh sticky: a 20s Thailand cut, pushes in and goes black
premise + the four doors      ink; doubles as the table of contents and the transfer list
01 PHUKET   letters 300svh    → pink body: white marquee band, the list, two drifting frames
02 PHI PHI  postcard 260svh   → white body: experiences as stops on a pink wake, three postcards
03 KRABI    cliffs 250svh     → dusk body: letterboxed cliff band, experiences carved big
04 MOON     lights out 280svh → black body: pink/white neon tubes, body-paint strokes, frames, honesty note
THE ITINERARY                 night; route map (5 legs, dates) + 4 numbers + 7 tap-to-jump tiles, then 7 stacking day cards, 20th–26th (Itinerary.tsx)
included / why                ink; included vs not, side by side; five lines of why
casting board (shared, night) → final frame (moon + neon) → form → credits → footer
```

Fixed chrome is exactly two things, as on Sri Lanka: the chapter navigator
(`01 / 04 · PHUKET · GOLDEN HOUR`, four filling segments, tap to jump, plus a
link to the week) and the GET INTO THE PLOT CTA (bottom bar on phones).

## 3. What's honest, and what isn't decided

- **Dates, duration, price, seats**: not confirmed. The hero says "Set by the
  full moon"; no price is shown anywhere. `trip.*.confirmed` in the content file.
- **The week**: the order and the transfers are the trip. The night-by-night
  split is a **draft**, stamped DRAFT ROUTE on the page (`week.confirmed`).
- **Inclusions**: the brief's categories only, flagged as being finalised
  (`included.confirmed`). Exclusions are flights, insurance and personal spends.
- **The Full Moon Party**: named as what it is, a public beach party on Haad
  Rin, Koh Phangan. No ticket, bar, set time or package is claimed, and the
  page says what's covered on the night is confirmed with the dates.
- **The Krabi → Koh Phangan move** is stated as road to the Gulf coast, then the
  ferry: the geography, not a booked operator.
- **Pictures**: place frames (Kalim Beach, Old Phuket Town, the Phi Phi aerial,
  Krabi) are from those places. Pool, lasers and every party frame are mood, and
  the page says so. Credits render at the foot of the page.

## 4. Performance and motion

- Reuses Bir's `Footage` (media mounts within about a screen of the viewport,
  plays only while visible), `MaskLines`, `Focus`, `useCalm` and `Calm`.
- The hero film is two cuts in `public/videos/thailand/afterhours/` (wide
  1440×810, about 7.8 MB; tall 720×1280, about 5.7 MB; recipe in `VIDEOS.md`).
  The poster is the LCP; the cut is chosen after mount by aspect ratio, plays
  only on screen, and is never loaded under reduced motion.
- Doors are sticky sections driven by scroll position: no scroll-jacking and
  no horizontal pinning. Phones get the same doors at full speed and no
  per-image filters.
- Reduced motion: every door renders a flat, still version; no autoplaying video;
  marquee, bob, halo and flicker are off.

## 5. Not in the menu yet

`JOURNEY_5` has no `nav`, so the masthead menu on other pages is unchanged and
the homepage still shows only Sri Lanka. Add
`nav: { label: "THAILAND", kicker: "THE AFTER HOURS CLUB" }` in
`content/journeys/journey5.ts` to list it.
