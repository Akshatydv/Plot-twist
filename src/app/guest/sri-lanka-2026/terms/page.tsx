import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DocSection, GuestDoc } from "@/components/guest/GuestDoc";
import { GUEST_TRIPS } from "@/lib/guestRegistration";

const trip = GUEST_TRIPS["sri-lanka-2026"];
const EMAIL = "hello@plotwist.in";
const ADDRESS = "Plot No. 127, Main Najafgarh Road, Delhi – 110041";

export const metadata: Metadata = {
  title: "Trip Terms & Conditions — Sri Lanka | Plot Twist",
  robots: { index: false, follow: false },
};

/** A numbered clause inside a section: "4.2 ...". */
function C({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p>
      <span className="mr-2 font-semibold text-sand">{n}</span>
      {children}
    </p>
  );
}

/**
 * TRIP TERMS — Sri Lanka (New Year Takeover).
 *
 * Commercial facts (price, full payment, cancellation (non-refundable within 10 days, else 50% charge), inclusions, twin
 * sharing) are the ones published in the Sri Lanka itinerary, December 2026.
 * The protective clauses are written to the limit of what Indian law usually
 * allows (savings clause in 17.4) but have NOT been reviewed by a lawyer.
 * Change any wording -> bump GUEST_TRIPS["sri-lanka-2026"].consentVersions.terms.
 */
export default function SriLankaTripTermsPage() {
  return (
    <GuestDoc
      trip={trip}
      title="Trip Terms & Conditions"
      version={trip.consentVersions.terms}
      intro="Sri Lanka: The New Year Takeover, 29 December 2026 to 4 January 2027. Please read these terms carefully. By paying for, registering for or joining the trip, you agree to be bound by them."
    >
      <DocSection n="1" title="About these terms">
        <C n="1.1">
          These terms form a binding agreement between you (“you”, the “guest”) and Plot Twist (“Plot Twist”, “we”, “us”), of {ADDRESS}, for
          the trip “Sri Lanka: The New Year Takeover” (the “Trip”).
        </C>
        <C n="1.2">
          The Guest Code of Conduct and safety guidelines and the Plot Twist privacy notice form part of these terms. If they conflict, these terms
          prevail.
        </C>
        <C n="1.3">
          You confirm that you are at least 18 years old on the first day of the Trip, that you have the legal capacity to enter into this
          agreement, and that the information you have given us is true and complete.
        </C>
        <C n="1.4">
          The itinerary, website, social media posts, videos, brochures and messages describe the Trip in good faith. They are illustrative and do
          not form part of this agreement except where these terms say so.
        </C>
      </DocSection>

      <DocSection n="2" title="Price and payment">
        <C n="2.1">The Trip price is ₹54,999 (Indian rupees fifty-four thousand nine hundred and ninety-nine) per person.</C>
        <C n="2.2">
          The full Trip price is payable at booking. Your seat is confirmed only once the full amount has been received by Plot Twist. Until then,
          we may release the seat to another guest.
        </C>
        <C n="2.3">
          Bank, card, payment-gateway and foreign-exchange charges are your responsibility. Any tax, fee or levy that is introduced or increased by
          a government or authority after booking may be passed on to you.
        </C>
      </DocSection>

      <DocSection n="3" title="Cancellation, no-shows and transfers">
        <C n="3.1">
          If you cancel, you must tell us in writing (WhatsApp or email). <strong className="text-sand">If you cancel within 10 days before the Trip starts, that is, on or after 19 December 2026, the Trip price is 100% non-refundable and no refund of any kind is due.</strong> If you cancel before 19 December 2026, the cancellation charge is 50% of
          the Trip price and the balance is refunded to the original payment method within a reasonable time. These charges apply because stays,
          transport and vendors are booked and paid for in advance on your behalf.
        </C>
        <C n="3.2">
          No refund is due if you do not arrive, arrive late, leave early, are refused boarding or entry, or do not use any part of the Trip,
          including any meal, night, transfer or activity, for any reason.
        </C>
        <C n="3.3">
          You may ask to transfer your seat to another person. Transfers are at Plot Twist’s sole discretion, the new guest must accept these
          terms and complete registration, and any costs of the change are payable by you.
        </C>
      </DocSection>

      <DocSection n="4" title="Accommodation and rooms">
        <C n="4.1">
          The Trip includes six nights’ accommodation: four nights in luxury villas at Azuri Manor and two nights in a luxury bungalow, or
          comparable alternatives under clause 6.
        </C>
        <C n="4.2">
          All rooms are on a twin-sharing basis: two guests per room. Single rooms are not offered.
        </C>
        <C n="4.3">
          Rooms and roommates are assigned by Plot Twist based on availability and group arrangements. We will try to accommodate requests, for
          example to share with a friend, but we do not guarantee any particular room, room type, view, floor, bed configuration or roommate, and
          assignments may change during the Trip.
        </C>
        <C n="4.4">
          You must follow each property’s house rules, including on noise, guests, smoking, pools and check-in and check-out times. You are
          responsible for any damage, loss, extra cleaning or fines caused by you or your visitors, and may be charged for them directly by the
          property or by Plot Twist.
        </C>
      </DocSection>

      <DocSection n="5" title="What’s included — and what isn’t">
        <p className="text-sand">Included</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Six nights’ twin-sharing accommodation as set out in clause 4.</li>
          <li>Daily breakfast.</li>
          <li>Colombo airport pickup and drop at the group times, and private group transport for the transfers in the itinerary.</li>
          <li>A beginner surf session with instructors, and the experiences shown in the itinerary.</li>
          <li>Plot Twist hosts with the group throughout the Trip.</li>
        </ul>
        <p className="pt-2 text-sand">Not included</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Flights to and from Colombo, and any travel outside the group schedule.</li>
          <li>Your Sri Lanka ETA (visa), passport and any other travel documents.</li>
          <li>Travel, medical and personal-belongings insurance.</li>
          <li>Drinks, party, club and event entry tickets, and any optional activity.</li>
          <li>Meals other than those in the itinerary, tips, shopping, laundry, phone and all other personal expenses.</li>
          <li>Anything not expressly listed as included.</li>
        </ul>
        <C n="5.1">
          When the group orders together, the bill is split equally between everyone at the table. You may order and pay separately by saying so
          before ordering. Many places in Sri Lanka do not accept cards or UPI, and card payments may carry a surcharge; you are responsible for
          carrying sufficient cash.
        </C>
      </DocSection>

      <DocSection n="6" title="Changes to the Trip">
        <C n="6.1">
          Plot Twist may change the itinerary, order of days, timings, routes, venues, activities, transport, hosts, accommodation and any other
          part of the Trip where we consider it necessary or advisable, including for weather, sea conditions, safety, availability, local
          regulation, operator decisions or group needs. Where a stay, activity or service is replaced, we will use a reasonable alternative.
        </C>
        <C n="6.2">
          Such changes do not entitle you to a refund, compensation or to cancel without the charge in clause 3.1.
        </C>
        <C n="6.3">
          If Plot Twist cancels the whole Trip for a reason other than a Force Majeure Event, we will refund the amount you have paid us. That
          refund is your sole and exclusive remedy, and we will have no further liability to you, including for flights, visas or other costs you
          have incurred.
        </C>
      </DocSection>

      <DocSection n="7" title="Force majeure">
        <C n="7.1">
          A “Force Majeure Event” is any event or circumstance beyond Plot Twist’s reasonable control, including natural disasters, extreme weather,
          floods, landslides, cyclones, tsunamis, fire, epidemics and pandemics, quarantine, war, terrorism, civil unrest, riots, strikes and
          lockdowns, curfews, acts or orders of any government or authority, changes in visa, entry or health rules, travel advisories, airline,
          rail or transport failures or cancellations, closure of roads, venues or attractions, failure of utilities or communications, and the
          failure or insolvency of a supplier.
        </C>
        <C n="7.2">
          Plot Twist is not liable for any failure, delay, change, cancellation, loss, injury, damage or expense caused by or resulting from a
          Force Majeure Event.
        </C>
        <C n="7.3">
          If a Force Majeure Event affects the Trip, we may change, shorten, postpone or cancel all or part of it. Any refund will be limited to
          amounts we actually recover from suppliers for the affected services, less costs already incurred, and may at our option be given as a
          credit towards a future Plot Twist trip. Any additional costs arising from a Force Majeure Event, such as extra nights, transport or
          rebooked flights, are your responsibility.
        </C>
      </DocSection>

      <DocSection n="8" title="Your documents, flights and insurance">
        <C n="8.1">
          You are solely responsible for holding a passport valid for at least six months after the Trip ends, an approved Sri Lanka ETA or visa,
          and any other document needed to leave India, enter Sri Lanka and return. Plot Twist is not liable if you are refused boarding or entry.
        </C>
        <C n="8.2">
          You book your own flights. You must arrive and depart within the times we give you. Plot Twist is not responsible for flight delays,
          cancellations, missed connections or schedule changes, or for any part of the Trip you miss as a result, and additional transfers will be
          at your cost.
        </C>
        <C n="8.3">
          We strongly recommend comprehensive travel insurance covering medical treatment, evacuation, cancellation, personal belongings and the
          activities on the itinerary. If you travel without it, you accept all the costs that insurance would have covered.
        </C>
      </DocSection>

      <DocSection n="9" title="Health and fitness">
        <C n="9.1">
          You confirm that you are fit to travel and to take part in the Trip, which involves heat, sun, sea, hills, long drives, late nights and
          walking. You must tell us in your registration of any medical condition, allergy or need that may affect you or the group.
        </C>
        <C n="9.2">
          You are responsible for your own medication. If you need medical treatment, you are responsible for its cost, and you authorise Plot
          Twist hosts to seek medical help for you and to share relevant information with medical providers and your emergency contact if they
          believe it is in your interest.
        </C>
      </DocSection>

      <DocSection n="10" title="The group and other guests">
        <C n="10.1">
          Plot Twist works to help everyone enjoy the Trip and stay together as a group: we plan the days, host the group and step in when
          something goes wrong. However, every guest is an independent adult responsible for their own actions.
        </C>
        <C n="10.2">
          Plot Twist does not guarantee, and is not responsible for, the behaviour, conduct, compatibility, opinions, words or actions of any
          other guest, of members of the public, or of staff of third-party suppliers, or the group atmosphere, dynamics or friendships formed.
        </C>
        <C n="10.3">
          You must treat other guests, hosts, suppliers and local people with respect and follow the Guest Code of Conduct. If anything concerns
          you, tell a host straight away.
        </C>
      </DocSection>

      <DocSection n="11" title="Our right to remove a guest">
        <C n="11.1">
          Plot Twist may, at its sole discretion and without refund or compensation, refuse to let you join, or remove you from, all or part of
          the Trip if your behaviour in our reasonable opinion is disrespectful, disruptive, a nuisance to the group, unsafe, unlawful, or in breach
          of these terms or the Guest Code of Conduct, or if you are unfit to continue.
        </C>
        <C n="11.2">
          If you are removed, all costs of your onward or return travel, accommodation and any other arrangements are yours, and you remain liable
          for any loss or damage you have caused.
        </C>
      </DocSection>

      <DocSection n="12" title="Alcohol, personal choices and risk">
        <C n="12.1">
          The Trip includes nights out where alcohol is available. You must drink responsibly, within the law and within your limits. No guest is
          ever required to drink or to take part in any activity.
        </C>
        <C n="12.2">
          Travel and group activities carry inherent risks, including illness, injury, accidents, sea and road hazards, theft and loss. You take
          part voluntarily and at your own risk, and you accept those risks.
        </C>
        <C n="12.3">
          Plot Twist is not liable for any injury, illness, loss, damage, fine or legal consequence that results from your consumption of alcohol
          or any other substance, your failure to follow the instructions of hosts, suppliers, lifeguards or authorities, your breach of local
          law, or any activity, outing or risk you choose to take on your own or outside the group schedule.
        </C>
        <C n="12.4">
          Illegal drugs are strictly prohibited. Sri Lankan drug laws are severe. Any guest found with illegal drugs will be removed under clause 11
          and may be reported to the authorities.
        </C>
      </DocSection>

      <DocSection n="13" title="Third-party suppliers">
        <C n="13.1">
          Accommodation, transport, drivers, trains, surf schools, restaurants, bars, clubs, events and other services are provided by independent
          third parties, not by Plot Twist. They operate under their own terms, licences and safety rules, which you must follow.
        </C>
        <C n="13.2">
          Plot Twist selects suppliers with reasonable care but is not responsible for their acts, omissions, defaults, standards or decisions, or
          for any loss, injury or damage they cause.
        </C>
      </DocSection>

      <DocSection n="14" title="No guarantees">
        <C n="14.1">
          Except as expressly stated in these terms, Plot Twist gives no guarantee, warranty or representation of any kind about the Trip. In
          particular, we do not guarantee weather, sunsets, views, sea or surf conditions, wildlife, crowds, the music, line-up, atmosphere or
          capacity of any venue, party or event, entry to any venue, train seats or classes, exact timings, group size or composition, or any
          particular experience, photo or outcome.
        </C>
      </DocSection>

      <DocSection n="15" title="Personal belongings">
        <C n="15.1">
          You are responsible for your money, passport, phone, valuables and other belongings at all times, including in vehicles, rooms and
          venues. Plot Twist is not liable for any loss, theft or damage to them.
        </C>
      </DocSection>

      <DocSection n="16" title="Photos, videos and your information">
        <C n="16.1">
          The Trip is photographed and filmed. By joining, you consent to Plot Twist using photos, videos and audio of you, and your name and
          likeness, as set out in the privacy notice, including on social media, other platforms and in advertising, without payment.
        </C>
        <C n="16.2">
          Your personal information, including the passport page you upload, is handled as described in the privacy notice.
        </C>
      </DocSection>

      <DocSection n="17" title="Limitation of liability">
        <C n="17.1">
          To the maximum extent permitted by law, Plot Twist, its founders, hosts, employees and agents are not liable for any indirect, incidental,
          special or consequential loss, or for any loss of enjoyment, opportunity, income or data, or for disappointment or distress.
        </C>
        <C n="17.2">
          To the maximum extent permitted by law, Plot Twist’s total liability to you arising out of or in connection with the Trip or these terms,
          however caused, is limited to the amount you have actually paid to Plot Twist for the Trip.
        </C>
        <C n="17.3">Any claim must be notified to us in writing within 30 days after the end of the Trip.</C>
        <C n="17.4">
          Nothing in these terms excludes or limits any liability that cannot be excluded or limited under applicable law, including liability for
          death or personal injury caused by Plot Twist’s own negligence.
        </C>
      </DocSection>

      <DocSection n="18" title="Indemnity">
        <C n="18.1">
          You agree to indemnify and hold harmless Plot Twist, its founders, hosts, employees and agents against all claims, losses, damages, fines,
          costs and expenses (including reasonable legal fees) arising out of your breach of these terms or the Guest Code of Conduct, your breach
          of any law, or your acts or omissions during the Trip, including damage to property and claims by other guests or third parties.
        </C>
      </DocSection>

      <DocSection n="19" title="Complaints">
        <C n="19.1">
          If something is wrong during the Trip, tell a host immediately so that it can be put right on the spot. If it is not resolved, write to
          us at {EMAIL} within 30 days after the Trip ends. A complaint not raised during the Trip, where it could have been, may not be considered.
        </C>
      </DocSection>

      <DocSection n="20" title="Governing law and disputes">
        <C n="20.1">These terms are governed by the laws of India.</C>
        <C n="20.2">
          The parties will first try to resolve any dispute through good-faith discussion for 30 days. Any dispute that is not resolved will be
          referred to arbitration by a sole arbitrator appointed by mutual agreement, under the Arbitration and Conciliation Act, 1996. The seat and
          venue of arbitration will be New Delhi and the language English.
        </C>
        <C n="20.3">Subject to clause 20.2, the courts at New Delhi have exclusive jurisdiction.</C>
      </DocSection>

      <DocSection n="21" title="General">
        <C n="21.1">
          These terms, the Guest Code of Conduct and the privacy notice are the entire agreement between you and Plot Twist about the Trip and
          replace any earlier statement, message or understanding.
        </C>
        <C n="21.2">
          If any provision is found invalid or unenforceable, it will be applied to the maximum extent permitted and the rest of these terms will
          continue in full force.
        </C>
        <C n="21.3">
          A failure or delay by Plot Twist in enforcing any right is not a waiver of it. Your rights under these terms are personal to you and
          cannot be transferred except under clause 3.3.
        </C>
        <C n="21.4">
          Plot Twist may update these terms. The version you agreed to at registration, recorded with your registration, applies to you, except
          where a change is required by law or is in your favour.
        </C>
        <C n="21.5">
          Notices to you may be given by WhatsApp, email or the phone number you gave us. Notices to Plot Twist must be sent to {EMAIL}.
        </C>
      </DocSection>
    </GuestDoc>
  );
}
