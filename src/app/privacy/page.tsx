import Link from "next/link";
import { Logo } from "@/components/Logo";

export const metadata = { title: "Privacy — Plot Twist", robots: { index: false, follow: true } };

/** Grievances about personal information or media go here. */
const GRIEVANCE_EMAIL = "hello@plotwist.in";

/**
 * PRIVACY NOTICE. Guests agree to this page on the registration form (one tick,
 * recorded with the trip's consentVersions.privacy / media_* in
 * lib/guestRegistration.ts). Change the wording materially -> bump those versions.
 * Not lawyer-reviewed; the draft banner was removed by the business, 15 Dec 2026.
 */
function H({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-[13px] tracked text-sand">{children}</h2>;
}

export default function PrivacyPage() {
  return (
    <main
      className="min-h-[100svh] px-5 py-14 text-sand sm:px-8 sm:py-20 lg:px-14"
      style={{ background: "radial-gradient(110% 80% at 30% 0%, #3d1030 0%, #1a0817 55%, #120510 100%)" }}
    >
      <div className="mx-auto max-w-[64ch]">
        <Logo className="text-[18px] sm:text-[22px]" />

        <h1 className="mt-10 font-display text-[clamp(2rem,7vw,3.4rem)] uppercase leading-[0.95]">Privacy</h1>
        <p className="mt-3 max-w-[50ch] text-sand/60">
          What we collect, why, who sees it, and how Plot Twist uses the photos and videos from our trips. Plot Twist is based at Plot No. 127, Main Najafgarh Road, Delhi – 110041. By applying, registering or travelling
          with Plot Twist, you agree to this notice.
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-[1.65] text-sand/80">
          <section>
            <H>WHAT WE COLLECT</H>
            <p className="mt-2">
              When you apply: your name, Instagram handle, mobile number, age, city, and your answers to the application questions.
            </p>
            <p className="mt-2">
              When you register as a confirmed guest: your full name, date of birth, mobile number, email, city, an emergency contact (their name,
              relationship to you and phone number), a note about any allergy or accessibility need, and a photo or scan of an identity document:
              your Aadhaar card for trips in India, or your passport’s photo page for trips abroad. We also record which terms, safety and privacy
              documents you agreed to, which version of each, and when.
            </p>
            <p className="mt-2">
              The site also records anonymous analytics, such as which pages load and which campaign link brought you here. This never includes
              your name, handle, phone number, city, age or answers, and the registration pages don’t load analytics or advertising trackers.
            </p>
          </section>

          <section>
            <H>WHY WE COLLECT IT</H>
            <p className="mt-2">
              To review applications, to contact you, to verify who is travelling, to plan and run the trip safely, to reach your emergency contact
              if something happens, and to keep a record of what you agreed to.
            </p>
          </section>

          <section>
            <H>PHOTOS, VIDEOS AND YOUR LIKENESS</H>
            <p className="mt-2">
              Plot Twist trips are photographed and filmed. By registering for and joining a Plot Twist trip, you agree and give your consent to
              Plot Twist, and to people working on its behalf, to photograph, film and record you during the trip, and to use those photos,
              videos and audio, together with your name, image, likeness and voice, and any content you share with us or tag us in.
            </p>
            <p className="mt-2">This includes using them:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>on Plot Twist’s social media, including Instagram, YouTube, Facebook and any other platform;</li>
              <li>on Plot Twist’s website, and in emails, presentations, brochures and itineraries;</li>
              <li>in paid and unpaid advertising, promotions and marketing campaigns, online and offline;</li>
              <li>shared with creators, partners and media for content about Plot Twist.</li>
            </ul>
            <p className="mt-2">
              Plot Twist may edit, crop, caption, combine, add music to and otherwise adapt this content. The permission is worldwide, has no
              time limit, continues after the trip ends, and is given without payment, royalty or any further approval from you. It is a
              condition of joining a Plot Twist trip.
            </p>
          </section>

          <section>
            <H>WHO SEES YOUR INFORMATION</H>
            <p className="mt-2">
              Authorised members of the Plot Twist team. Registrations are stored with Supabase, our database provider, under access controls that
              block public reading. ID documents are kept in private storage with no public link and are opened only through short-lived secure
              links. Where a trip operator genuinely needs part of your information, such as an allergy for catering or a name for a booking, we
              share only that part. We don’t sell or rent your personal information.
            </p>
            <p className="mt-2">We may also share your information:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>with hotels, villas and other accommodation, which are often required by local law to record guests’ passport details;</li>
              <li>with transport, activity and venue suppliers, airlines and immigration, where needed to make or confirm a booking;</li>
              <li>with doctors, hospitals, insurers and your emergency contact if you are ill, injured or in danger, or we believe you may be;</li>
              <li>with police, courts, government or regulatory authorities where we are required or permitted to by law, or to protect the safety, rights or property of Plot Twist, our guests or others;</li>
              <li>with our service providers, such as hosting, storage, email and messaging, who process it for us.</li>
            </ul>
            <p className="mt-2">
              Because our trips take place abroad and some of our service providers operate outside India, your information may be transferred to
              and processed in other countries, including the country you are travelling to.
            </p>
          </section>

          <section>
            <H>THE TRIP GROUP</H>
            <p className="mt-2">
              Confirmed guests are added to a trip WhatsApp group with the hosts and other guests, so your name, number and profile are visible to
              the group. Guests also take their own photos and videos and may post them. Plot Twist does not control, and is not responsible for,
              what other guests capture, share or post.
            </p>
          </section>

          <section>
            <H>PAYMENTS</H>
            <p className="mt-2">
              Payments are made through your bank, UPI app or payment provider. We receive confirmation of the payment, but we do not see or store
              your card details or banking passwords.
            </p>
          </section>

          <section>
            <H>HOW LONG WE KEEP IT</H>
            <p className="mt-2">
              For as long as we need it to run our trips, to keep a record of what was agreed, and to meet legal and accounting requirements.
              Photos and videos are kept and used as described above.
            </p>
          </section>

          <section>
            <H>SECURITY</H>
            <p className="mt-2">
              We use reasonable technical and organisational measures to protect your information. No method of storing or sending information
              over the internet is completely secure, so we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <H>AGE AND ACCURACY</H>
            <p className="mt-2">
              Our trips are for adults aged 18 and over, and we do not knowingly collect information from anyone under 18. You are responsible for
              making sure the information you give us, including your emergency contact’s details, is accurate, and that your emergency contact
              is happy for you to share them with us.
            </p>
          </section>

          <section>
            <H>CHANGES TO THIS NOTICE</H>
            <p className="mt-2">
              We may update this notice from time to time. The version you agreed to is recorded with your registration. The latest version is
              always on this page.
            </p>
          </section>

          <section>
            <H>GRIEVANCES</H>
            <p className="mt-2">
              If you have a grievance about how your information or content has been handled, email us at{" "}
              <a href={`mailto:${GRIEVANCE_EMAIL}`} className="border-b border-sand/40 text-sand hover:border-sand">
                {GRIEVANCE_EMAIL}
              </a>{" "}
              with your name, the trip, and what it’s about. We’ll look into it and get back to you.
            </p>
          </section>
        </div>

        <Link
          href="/"
          className="mt-14 inline-flex items-center gap-2 border-b border-sand/30 pb-1 text-[12px] tracked text-sand/60 hover:text-sand"
        >
          ← back to the plot
        </Link>
      </div>
    </main>
  );
}
