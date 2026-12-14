import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { ReviewsWall } from "@/components/reviews/ReviewsWall";
import { Stars } from "@/components/reviews/Stars";
import { isReviewsDemo } from "@/lib/reviewsDemo";
import { statsOf } from "@/lib/reviews";
import { listApprovedReviews } from "@/lib/reviewsStore";

/** New reviews show up straight away (the API revalidates), and at most five minutes later regardless. */
export const revalidate = 300;

const TITLE = "Reviews — what people said after the trip | Plot Twist";
const DESCRIPTION = "Real words and real photos from people who travelled with Plot Twist.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/reviews" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/reviews" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

/**
 * /reviews — the reviews and nothing else. The form lives at /reviews/share.
 * Only APPROVED reviews are ever read here (see lib/reviewsStore.ts); nothing is invented.
 */
export default async function ReviewsPage() {
  const reviews = await listApprovedReviews();
  const { count, average } = statsOf(reviews);

  return (
    <>
      {isReviewsDemo() && (
        <p role="status" className="fixed inset-x-0 top-0 z-[90] bg-[#FFD75E] px-4 py-1.5 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-ink">
          Sample data — development preview only. None of this is real.
        </p>
      )}

      <main className="paper relative min-h-[80svh] overflow-hidden px-5 pb-24 pt-6 text-ink sm:px-8 sm:pb-32 lg:px-14">
        <div className="grain pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-[1300px]">
          <header className="flex items-center justify-between gap-4">
            <Link href="/" aria-label="Plot Twist — home" className="rounded-full bg-ink p-3 text-sand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
              <Logo className="text-[10px] sm:text-[12px]" />
            </Link>
            <Link href="/reviews/share" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/70 underline decoration-pink decoration-2 underline-offset-4 hover:text-ink">
              Write a review
            </Link>
          </header>

          <div className="mt-12 text-center sm:mt-16">
            <h1 className="font-display text-[clamp(2.8rem,10vw,7rem)] uppercase leading-[0.9] tracking-[-0.01em]">
              From the <span className="font-serif normal-case italic tracking-[-0.02em] text-pink">cast.</span>
            </h1>
            {average !== null && count > 0 && (
              <div className="mt-6 flex items-center justify-center gap-3" aria-label={`Average rating ${average} out of 5 from ${count} review${count > 1 ? "s" : ""}`}>
                <span className="font-display text-[2rem] leading-none">{average.toFixed(1)}</span>
                <Stars rating={average} size={20} color="#FF4F87" empty="rgba(26,13,10,0.18)" label={false} />
                <span className="text-[11px] uppercase tracking-[0.2em] text-ink/60">
                  {count} review{count > 1 ? "s" : ""}
                </span>
              </div>
            )}
          </div>

          <div className="mt-14 sm:mt-20">
            {count > 0 ? (
              <ReviewsWall reviews={reviews} />
            ) : (
              <p className="text-center font-serif text-[1.5rem] text-ink/70">The first stories are on their way.</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
