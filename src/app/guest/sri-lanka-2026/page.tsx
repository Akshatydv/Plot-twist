import type { Metadata } from "next";
import { GuestRegistrationPage } from "@/components/guest/GuestRegistrationPage";

/** Evaluated per request so the page closes itself exactly when the trip starts. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guest registration — Sri Lanka | Plot Twist",
  description: "Guest registration for confirmed Plot Twist guests travelling to Sri Lanka, 29 December 2026 – 4 January 2027.",
  // Private by design: shared with confirmed guests, never something to index.
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

export default function SriLankaGuestRegistration() {
  return <GuestRegistrationPage tripId="sri-lanka-2026" />;
}
