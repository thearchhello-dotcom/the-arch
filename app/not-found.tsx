import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import PatternBand from "@/components/PatternBand";
import Footer from "@/components/Footer";
import { DoodleUnderline } from "@/components/Doodles";
import { publishedEdits } from "@/data/edits";
import { site } from "@/lib/site";

/**
 * The page anyone sees at an address that does not exist: an old pin, a
 * mistyped link, an edit that has been taken down. Without it they got Next's
 * plain black-and-white 404 and left. This keeps them on the site with the
 * newest edits and the main ways in. Next still sends a real 404 status and
 * tells search engines not to index it.
 */
export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  const latest = publishedEdits.filter((e) => !e.draft).slice(0, 4);
  const pill =
    "font-display text-sm font-semibold px-5 py-2.5 rounded-pill bg-card text-ink border border-line hover:border-terracotta hover:text-terracotta transition-colors";

  return (
    <>
      <Header />
      <PatternBand className="h-[300px]" />

      <section className="over-pattern px-5 pt-12 pb-10 sm:px-8 sm:pt-20 md:px-14 flex flex-col gap-5 max-w-2xl">
        <span className="font-body font-bold text-xs tracking-widest uppercase text-terracotta">Page not found</span>
        <h1 className="font-display text-[30px] sm:text-4xl md:text-[44px] font-semibold text-ink">
          This page has wandered off.
        </h1>
        <DoodleUnderline colour="gold" width={150} className="-mt-3" />
        <p className="text-ink-soft leading-relaxed">
          The link may be old, or the page may have moved. Everything else is still here: the
          newest edits are just below, or start from one of these.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/edits" className={pill}>All the edits</Link>
          <Link href="/shop" className={pill}>The shop</Link>
          {site.showGiftsLink && <Link href="/gifts" className={pill}>Gifts</Link>}
          <Link href="/" className={pill}>Home</Link>
        </div>
      </section>

      {latest.length > 0 && (
        <section className="px-5 pb-16 sm:px-8 md:px-14 max-w-2xl">
          <h2 className="font-display text-2xl font-semibold text-ink mb-4">The newest edits</h2>
          <ul className="flex flex-col gap-3">
            {latest.map((e) => (
              <li key={e.slug}>
                <Link
                  href={`/edits/${e.slug}`}
                  className="block bg-card rounded-2xl px-5 py-4 border border-line hover:border-terracotta transition-colors"
                >
                  <span className="font-display text-lg font-semibold text-ink">{e.title}</span>
                  {e.searchTitle && <span className="block text-sm text-ink-soft">{e.searchTitle}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Footer />
    </>
  );
}
