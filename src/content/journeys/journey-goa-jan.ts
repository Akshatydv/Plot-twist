/**
 * GOA · JANUARY — 23–26 January 2027 (Sat–Tue).
 *
 * The page is the Season Opener's page (pageVariant "goaopener" → GoaDecPage,
 * copy in content/goaDec.ts) on the January dates. Its own id, so January's
 * applications never mix with December's or New Year's. Both older Goa URLs
 * redirect here (next.config.ts) while January is the Goa trip on sale.
 */

import { JOURNEY_GOA_OPENER } from "./journey-goa-opener";
import type { JourneyConfig } from "./types";

export const JOURNEY_GOA_JAN: JourneyConfig = {
  ...JOURNEY_GOA_OPENER,
  retired: false,
  id: "GOA-JAN-2027",
  slug: "goa-january",
  displayName: "Goa · Republic Day Weekend",
  nav: { label: "GOA · REPUBLIC DAY WEEKEND", kicker: "23–26 JAN" },
  campaignId: "goa_jan_launch",
  seo: {
    title: "Goa Group Trip, Republic Day Weekend 23–26 Jan 2027 | Plot Twist",
    description:
      "The Republic Day long weekend in Goa, 23–26 Jan 2027: a luxury villa, Bollywood night, an all-white yacht sundowner, South Goa by road and a slow last morning, with sixteen people your age. Apply, and a real person reads every word of it.",
    startDate: "2027-01-23",
    endDate: "2027-01-26",
    destination: "Goa, India",
  },
  pageVariant: "goaopener",
  storageKey: "plottwist.plot.goajan.v1",
};
