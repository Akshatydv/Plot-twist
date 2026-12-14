import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { ReviewForm } from "@/components/reviews/ReviewForm";

const TITLE = "Write a review | Plot Twist";

export const metadata: Metadata = {
  title: TITLE,
  description: "Been on a Plot Twist trip? Tell it like it was.",
  alternates: { canonical: "/reviews/share" },
};

/** /reviews/share — the public review form: the link to send to travellers. */
export default function ShareReviewPage() {
  return (
    <>
      <main
        className="relative overflow-hidden px-5 pb-24 pt-6 text-sand sm:px-8"
        style={{ background: "radial-gradient(110% 80% at 80% 0%, #3d1030 0%, #1a0817 60%, #120510 100%)" }}
      >
        <div className="grain pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[760px]">
          <header className="flex items-center justify-between gap-4">
            <Link href="/" aria-label="Plot Twist — home">
              <Logo className="text-[12px] sm:text-[14px]" />
            </Link>
            <Link href="/reviews" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sand/70 hover:text-sand">
              Read the reviews
            </Link>
          </header>
          <h1 className="mt-14 font-display text-[clamp(2.6rem,9vw,5rem)] uppercase leading-[0.9]">
            Tell it <span className="font-serif normal-case italic text-[#FF4F87]">like it was.</span>
          </h1>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-sand/75">
            Every review goes up exactly as written. Photos have their location data stripped automatically. Ask us to take yours down any time.
          </p>
          <div className="mt-10 rounded-[30px] bg-[#fff1dc] p-2 text-ink sm:p-3">
            <ReviewForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
