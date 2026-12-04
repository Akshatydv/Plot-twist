import { redirect } from "next/navigation";

/**
 * /thailand is the short link for Journey 5 — Thailand, The After Hours Club —
 * which lives at /journey/thailand. next.config.ts redirects first; this is the
 * fallback if that redirect is ever removed. Temporary, so the short link can
 * point at a different Thailand trip later without anything cached against it.
 */
export default function Page() {
  redirect("/journey/thailand");
}
