import type { Metadata } from "next";
import { GuestRegistrationPage } from "@/components/guest/GuestRegistrationPage";

/** Evaluated per request so the page closes itself exactly when the trip starts. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guest registration — Goa | Plot Twist",
  description: "Guest registration for confirmed Plot Twist guests travelling to Goa, 17–20 October 2026.",
  // Private by design: shared with confirmed guests, never something to index.
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

export default function GoaGuestRegistration() {
  return <GuestRegistrationPage tripId="goa-2026" />;
}
