import { ApplicationForm } from "@/components/ApplicationForm";
import { ContactTeaCup } from "@/components/ContactTeaCup";
import { Footer } from "@/components/Footer";
import { WhatsATen } from "@/components/WhatsATen";
import { baliIndex, cast, contactPrefill } from "@/content/bali";
import { Calm } from "../bir/Scenery";
import { BaliHero } from "./Hero";
import { Intro, JourneyGlance } from "./Intro";
import { ChapterBeginning, ChapterGili, ChapterUbud } from "./Chapters";
import { Itinerary } from "./Itinerary";
import { Gallery } from "./Gallery";
import { Details, Faq, FinalCta, PhotoCredits, Pricing } from "./Close";
import { ChapterNav, StickyCta } from "./Chrome";

/**
 * BALI — ONE ISLAND. A THOUSAND PLOT TWISTS. Journey 6.
 *
 * ─── THE EMOTIONAL ARC ──────────────────────────────────────────────────────
 *
 *   excitement   the opening titles (film) → "not your usual Bali trip"
 *                → the route: one island, three worlds
 *   discovery    01 THE BALI BEGINNING   ink + pink    Seminyak · Nusa Penida · Holi
 *   escape       02 LOST IN GILI         sand + lagoon Gili Trawangan (the one light chapter)
 *   adventure    03 THE UBUD RESET       jungle + rice Ubud, ATV, waterfalls
 *   desire       day by day → the mood board → the details → the price
 *                → questions → the casting board → the end credits → the form
 *
 * Every chapter opens through the same device, a window that widens to full
 * bleed (Chapters.tsx `Door`), and then plays a body layout of its own: a
 * swapping-frame list with a Holi colour band; an island loop that draws
 * itself; a letterbox and a mosaic.
 *
 * Every word, price, date and inclusion is in content/bali.ts.
 */
export function BaliPage() {
  return (
    <Calm>
      <main className="bali relative overflow-x-clip">
        <BaliHero />
        <Intro />
        <JourneyGlance />

        <ChapterBeginning />
        <ChapterGili />
        <ChapterUbud />

        <Itinerary />
        <Gallery />
        <Details />
        <Pricing />
        <Faq />
        <WhatsATen compact composition={cast.composition} index={baliIndex("cast")} bridge={cast.bridge} tone="night" />
        <FinalCta />
        <ApplicationForm index={baliIndex("application")} />
        <PhotoCredits />
        <Footer tone="night" />

        <ChapterNav />
        <StickyCta />
      </main>

      <ContactTeaCup prefill={contactPrefill} />
    </Calm>
  );
}
