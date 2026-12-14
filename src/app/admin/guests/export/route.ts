import { requireAdmin } from "@/lib/admin";
import { guestsToCsv, listGuests } from "@/lib/adminGuests";
import { CURRENT_GUEST_TRIP_ID, GUEST_TRIPS, guestTripById } from "@/lib/guestRegistration";

export const dynamic = "force-dynamic";

/**
 * CSV of guest registrations for trip operations. Behind the same two gates
 * as every /admin route: middleware, and requireAdmin() here (a signed-in
 * user who is not on ADMIN_EMAILS is signed out and redirected, never served).
 * GET only reads; nothing is cached.
 */
export async function GET(request: Request) {
  await requireAdmin();
  const trip = guestTripById(new URL(request.url).searchParams.get("trip")) ?? GUEST_TRIPS[CURRENT_GUEST_TRIP_ID];
  const csv = guestsToCsv(await listGuests({ tripId: trip.id }));
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${trip.id}-guests.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
