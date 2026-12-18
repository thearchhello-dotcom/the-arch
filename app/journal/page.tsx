import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import PatternBand from "@/components/PatternBand";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import { postProductIds, publishedPosts } from "@/data/journal";
import { site } from "@/lib/site";
import { JsonLd, collectionPage } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "The Journal",
  description:
    "Gift guides and styling notes from The Arch, with every piece linked and priced up in full.",
};

const longDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : null;

export default function JournalIndexPage() {
  return (
    <>
      <JsonLd
        data={collectionPage({
          path: "/journal",
          name: "The Journal",
          description: metadata.description as string,
          entries: publishedPosts.map((p) => ({ path: `/journal/${p.slug}`, name: p.searchTitle ?? p.title })),
        })}
      />
      <Header />
      <PatternBand className="h-[300px]" />

      <section className="over-pattern px-5 pt-12 pb-8 sm:px-8 sm:pt-20 sm:pb-10 md:px-14 flex flex-col gap-5 max-w-2xl">
        <span className="font-body font-bold text-xs tracking-widest uppercase text-terracotta">
          The Journal
        </span>
        <h1 className="font-display text-[30px] sm:text-4xl md:text-[44px] font-semibold leading-tight text-ink">
          Guides, with every piece priced up.
        </h1>
        <p className="text-lg leading-relaxed text-ink-soft">
          Gift ideas and styling notes from me, here in Cumbria. Everything I pick is linked and
          priced, and each guide has its own filter in the shop, so you can see it all together.
        </p>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20 md:px-14">
        {publishedPosts.length === 0 ? (
          <div className="max-w-xl rounded-[28px] border-2 border-dashed border-taupe/60 px-10 py-16 text-center">
            <p className="font-display text-lg font-semibold text-ink mb-2">The first guide is on its way.</p>
            <p className="text-sm text-ink-soft">Check back soon.</p>
          </div>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl">
            {publishedPosts.map((post) => {
              const date = longDate(post.updated ?? post.published);
              return (
                <li key={post.slug}>
                  <Link
                    href={`/journal/${post.slug}`}
                    className="group block h-full rounded-[24px] bg-card border border-line p-6 sm:p-7 transition-transform hover:-translate-y-1 hover:shadow-lg"
                  >
                    <span className="font-body font-bold text-xs tracking-widest uppercase text-terracotta">
                      {post.kind}
                    </span>
                    <h2 className="font-display text-2xl font-semibold text-ink mt-2 mb-2 group-hover:text-terracotta transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-ink-soft leading-relaxed mb-4">{post.description}</p>
                    <p className="text-sm text-ink-faint">
                      {postProductIds(post).length} pieces{date ? <> &middot; {date}</> : null}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <Newsletter />
      <Footer />
    </>
  );
}
