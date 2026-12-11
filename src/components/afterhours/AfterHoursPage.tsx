import { ApplicationForm } from "@/components/ApplicationForm";
import { ContactTeaCup } from "@/components/ContactTeaCup";
import { Footer } from "@/components/Footer";
import { WhatsATen } from "@/components/WhatsATen";
import { ahIndex, cast, contactLine } from "@/content/afterhours";
import { Calm } from "../bir/Scenery";
import { AfterHero, Premise } from "./Hero";
import { ChapterKrabi, ChapterPhiPhi, ChapterSamui, ChapterSongkran } from "./Chapters";
import { OfferRibbon, SplashLayer } from "./Water";
import { Itinerary } from "./Itinerary";
import { FinalCta, Included, PhotoCredits, Why } from "./Close";
import { ChapterNav, StickyCta } from "./Chrome";

/**
 * THAILAND — SONGKRAN EDITION. Journey 5. (Was The After Hours Club; the
 * component and folder keep that name so the routing doesn't change.)
 *
 * ─── THE RHYTHM: AN ENTRANCE INTO A WATER FESTIVAL ───────────────────────────
 *
 *   hero (the film, water on the lens, the countdown) → the offer ribbon
 *   → premise (four worlds)
 *   → 01 THE FIRST DROP → dusk        KRABI      9–10 Apr
 *   → 02 GO UNDER → white/caustics    PHI PHI    10 Apr
 *   → 03 WISH YOU WERE HERE → pink    KOH SAMUI  11–12 Apr
 *   → 04 THE SPLASH → hot pink        SONGKRAN   13–15 Apr, Phuket
 *   → the deck of eight days → included, why → cast → final → form
 *
 * Tap anywhere and it splashes (SplashLayer). All water effects live in
 * Water.tsx; every one is still under reduced motion.
 */
export function AfterHoursPage() {
  return (
    <Calm>
      <main className="ah relative overflow-x-clip">
        <AfterHero />
        <OfferRibbon />
        <Premise />

        <ChapterKrabi />
        <ChapterPhiPhi />
        <ChapterSamui />
        <ChapterSongkran />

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
        <SplashLayer />
      </main>

      <ContactTeaCup whatsappNumber={contactLine.whatsapp} prefill={contactLine.prefill} />
    </Calm>
  );
}
