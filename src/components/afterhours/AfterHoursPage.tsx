import { ApplicationForm } from "@/components/ApplicationForm";
import { ContactTeaCup } from "@/components/ContactTeaCup";
import { Footer } from "@/components/Footer";
import { WhatsATen } from "@/components/WhatsATen";
import { ahIndex, cast, contactLine } from "@/content/afterhours";
import { Calm } from "../bir/Scenery";
import { AfterHero, Premise } from "./Hero";
import { ChapterFullMoon, ChapterKrabi, ChapterPhiPhi, ChapterPhuket } from "./Chapters";
import { Itinerary } from "./Itinerary";
import { FinalCta, Included, PhotoCredits, Why } from "./Close";
import { ChapterNav, StickyCta } from "./Chrome";

/**
 * THAILAND — THE AFTER HOURS CLUB. Journey 5.
 *
 * Sri Lanka's ambition, a third of its length. Design and the reasons behind
 * it: docs/thailand-after-hours-design.md.
 *
 * ─── THE RHYTHM ─────────────────────────────────────────────────────────────
 *
 *   dusk (hero) → ink (premise + the four doors)
 *   → 01 ember → SUN opens → cream/coral       PHUKET        golden hour
 *   → 02 cream → TIDE rises → foam/lagoon      PHI PHI       full sun
 *   → 03 jungle → CLIFFS part → jungle/stone   KRABI         last light
 *   → 04 dusk → MOON rises, NEON on → black    FULL MOON     after hours
 *   → paper (the week, on one screen) → ink (included, why)
 *   → night (cast) → moon (final) → form
 *
 * Each chapter is one transition and one screen of content. The itinerary is
 * never spread across the chapters: it lives once, in full, in The Week.
 *
 * ─── SHARED, AND UNCHANGED ──────────────────────────────────────────────────
 * Casting board, application form, footer and tea cup are the components
 * every journey runs, in their `night` tone. Nothing shared was edited.
 */
export function AfterHoursPage() {
  return (
    <Calm>
      <main className="ah relative overflow-x-clip">
        <AfterHero />
        <Premise />

        <ChapterPhuket />
        <ChapterPhiPhi />
        <ChapterKrabi />
        <ChapterFullMoon />

        <Itinerary />
        <Included />
        <Why />
        <WhatsATen compact composition={cast.composition} index={ahIndex("cast")} bridge={cast.bridge} tone="night" />
        <FinalCta />
        <ApplicationForm index={ahIndex("application")} />
        <PhotoCredits />
        <Footer tone="night" />

        <ChapterNav />
        <StickyCta />
      </main>

      <ContactTeaCup whatsappNumber={contactLine.whatsapp} prefill={contactLine.prefill} />
    </Calm>
  );
}
