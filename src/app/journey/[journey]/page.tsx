import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { JourneyPage } from "@/components/JourneyPage";
import { JOURNEYS, journeyBySlug, journeyOwnsRoot } from "@/content/journeys";
import { JsonLd } from "@/components/seo/JsonLd";
import { journeyGraph } from "@/lib/seo/schema";
import { faq } from "@/content/thailand";
import { faq as baliFaq } from "@/content/bali";

/** Bali's answered questions only: an unanswered one is not rendered as an answer, so it is not marked up as one. */
const baliFaqSchema = baliFaq.items.filter((i): i is { q: string; answer: string } => Boolean(i.answer)).map((i) => ({ q: i.q, a: i.answer }));

/**
 * /journey/1, /journey/2, /journey/3 … (old slugs redirect: see next.config.ts)
 *
 * Statically generated from the registry, so adding a journey adds a route
 * with no file change here.
 */
export function generateStaticParams() {
  return JOURNEYS.map((j) => ({ journey: j.slug }));
}

/** Anything not in the registry is a 404, not a blank hunt. */
export const dynamicParams = false;

/**
 * A MYSTERY JOURNEY MIRRORS THE ROOT PAGE. A REVEALED ONE DOES NOT.
 *
 * Every journey used to ship the root title and description verbatim, on the
 * reasoning that a shared link should pose the question rather than answer it.
 * That is still exactly right for `pageVariant: "mystery"`, where the withheld
 * destination is the product.
 *
 * It was wrong for the two journeys that state their destination in their own
 * H1. Goa and EDC Thailand were carrying a title that named neither, so the
 * only page on this site with real search demand behind it — a festival with
 * dates, a venue and a country people are actively looking up — was invisible
 * for every term that could have found it, and read to a crawler as a
 * duplicate of the homepage besides. Metadata cannot give away what the hero
 * already says out loud.
 *
 * So the per-journey pair is used when the registry defines one, and the
 * generic pair is inherited when it does not. See `seo` in content/journeys/types.ts.
 *
 * The canonical points at this journey's own URL either way, so two journeys
 * are never treated as duplicates of each other.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ journey: string }>;
}): Promise<Metadata> {
  const { journey } = await params;
  const path = `/journey/${journey}`;
  const config = JOURNEYS.find((j) => j.slug === journey);

  // og:url has to agree with the canonical, or a share and a crawl disagree
  // about which URL this page actually is. The layout sets both to "/".
  const base: Metadata = { alternates: { canonical: path }, openGraph: { url: path } };
  if (!config?.seo) return base;

  const { title, description, image } = config.seo;
  // A journey with its own card photograph shares that; otherwise the site's
  // generated card (app/opengraph-image.tsx) is inherited as before.
  const images = image ? [{ url: image, width: 2000, height: 1333, alt: title }] : undefined;
  return {
    ...base,
    title,
    description,
    // Restated on both social cards: a share of the EDC page should say what
    // it is, not repeat the site's generic line.
    openGraph: { ...base.openGraph, title, description, ...(images && { images }) },
    twitter: { title, description, ...(images && { card: "summary_large_image" as const, images: [image!] }) },
  };
}

export default async function Page({ params }: { params: Promise<{ journey: string }> }) {
  const { journey: slug } = await params;

  // The default journey owns "/". Serving it here too would be the same page
  // on two URLs, so this one hands over rather than duplicating it.
  // (Unless the brand homepage owns "/" — see HOMEPAGE_OWNS_ROOT.)
  const journey = journeyBySlug(slug);
  if (!journey) notFound();
  if (journeyOwnsRoot(journey)) redirect("/");
  // A retired journey has no page. Old links (an ad, a QR code, a saved tab)
  // land on the homepage rather than on a 404 or an application nobody is
  // running. See `retired` in content/journeys/types.ts.
  if (journey.retired) redirect("/");

  return (
    <>
      {/*
        Structured data only for a journey that has declared its SEO block —
        which, by the rule in types.ts, means only one that already states its
        destination on the page. A mystery journey emits nothing rather than
        describing a trip it refuses to name.
      */}
      {journey.seo && (
        <JsonLd
          data={journeyGraph({
            path: `/journey/${journey.slug}`,
            name: journey.seo.title,
            description: journey.seo.description,
            startDate: journey.seo.startDate,
            endDate: journey.seo.endDate,
            destination: journey.seo.destination,
            // Only Journey 02 renders a visible FAQ, and the markup is only
            // honest because it does. See faqSchema in lib/seo/schema.ts.
            faq: journey.pageVariant === "edc" ? faq.items : journey.pageVariant === "bali" ? baliFaqSchema : undefined,
          })}
        />
      )}
      <JourneyPage journey={journey} />
    </>
  );
}
