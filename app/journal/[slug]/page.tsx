import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import PatternBand from "@/components/PatternBand";
import Footer from "@/components/Footer";
import DisclosureNote from "@/components/DisclosureNote";
import Newsletter from "@/components/Newsletter";
import ProductCard from "@/components/ProductCard";
import { getPost, postProductIds, publishedPosts } from "@/data/journal";
import { getProduct } from "@/data/products";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return publishedPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "The Journal" };
  return {
    title: post.searchTitle ?? post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      images: ["/logo-the-arch-square-dot.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["/logo-the-arch-square-dot.png"],
    },
  };
}

const longDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : null;

export default async function JournalPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${site.domain}/journal/${post.slug}`;
  const publishedOn = longDate(post.published);
  const updatedOn = post.updated && post.updated !== post.published ? longDate(post.updated) : null;

  // Every piece once, named and linked to the shop's own page and nothing more,
  // as on the edit pages: no price, no Offer, no rating in the structured data.
  const pieces = postProductIds(post).map((id) => getProduct(id)!);
  const modified = post.updated ?? post.published;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: url,
        inLanguage: "en-GB",
        ...(post.published ? { datePublished: post.published } : {}),
        ...(modified ? { dateModified: modified } : {}),
        author: { "@id": `${site.domain}/#gemma` },
        publisher: { "@id": `${site.domain}/#organization` },
        isPartOf: { "@id": `${site.domain}/#website` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#pieces`,
        name: `The pieces in ${post.title}`,
        numberOfItems: pieces.length,
        itemListElement: pieces.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `${p.name} (${p.retailer})`,
          ...(p.affiliateUrl ? { url: p.affiliateUrl } : {}),
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.domain },
          { "@type": "ListItem", position: 2, name: "The Journal", item: `${site.domain}/journal` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  // More from the Journal, by position rather than similarity: the next three
  // posts, wrapping round, as on the edit pages, so every post gets links.
  const others = publishedPosts.filter((p) => p.slug !== post.slug);
  const at = Math.max(0, publishedPosts.findIndex((p) => p.slug === post.slug));
  const more = others.length <= 3 ? others : [0, 1, 2].map((k) => others[(at + k) % others.length]);

  return (
    <div className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <PatternBand className="h-[280px]" />

      {post.draft && (
        <div className="px-5 pt-6 sm:px-8 md:px-14">
          <p className="max-w-2xl text-sm bg-ink text-card rounded-2xl px-5 py-4">
            <strong className="font-semibold">Draft, only visible to you.</strong> It won&apos;t appear on the live site,
            in the sitemap or in the shop until you delete <code>draft: true</code> from this post in{" "}
            <code>data/journal.ts</code>.
          </p>
        </div>
      )}

      <section className="over-pattern px-5 pt-10 pb-6 sm:px-8 sm:pt-16 md:px-14 flex flex-col gap-4 sm:gap-5 max-w-2xl">
        <nav aria-label="Breadcrumb" className="font-body font-bold text-xs tracking-widest uppercase text-terracotta">
          <ol className="flex flex-wrap items-center gap-x-2">
            <li>
              <Link href="/" className="hover:underline underline-offset-4">Home</Link>
            </li>
            <li aria-hidden="true">&rsaquo;</li>
            <li>
              <Link href="/journal" className="hover:underline underline-offset-4">The Journal</Link>
            </li>
            <li aria-hidden="true">&middot;</li>
            <li className="text-ink-faint">{post.kind}</li>
          </ol>
        </nav>
        <h1 className="font-display text-[30px] sm:text-4xl md:text-[44px] font-semibold leading-tight text-ink">
          {post.title}
        </h1>
        <p className="text-lg leading-relaxed text-ink-soft">{post.description}</p>
        {post.intro && <p className="text-ink-soft leading-relaxed">{post.intro}</p>}
        {publishedOn && (
          <p className="text-sm text-ink-faint">
            Written by {site.owner} in Cumbria &middot; {publishedOn}
            {updatedOn && <> &middot; updated {updatedOn}</>}
          </p>
        )}
      </section>

      {/* Disclosure sits ABOVE the first affiliate link, as on the edits. */}
      <section className="px-5 pb-8 sm:px-8 md:px-14">
        <DisclosureNote className="max-w-2xl" noun="guide" />
      </section>

      <article className="px-5 pb-10 sm:px-8 md:px-14">
        {post.body.map((block, i) => {
          if (block.type === "h2") {
            return (
              <h2 key={i} className="font-display text-2xl font-semibold text-ink mt-10 mb-4 max-w-2xl">
                {block.text}
              </h2>
            );
          }
          if (block.type === "h3") {
            return (
              <h3 key={i} className="font-display text-xl font-semibold text-ink mt-8 mb-2 max-w-2xl">
                {block.text}
              </h3>
            );
          }
          if (block.type === "p") {
            return (
              <p key={i} className="leading-loose text-ink-soft mb-4 max-w-2xl">
                {block.text}
              </p>
            );
          }
          const items = block.ids.map((id) => getProduct(id)).filter((p): p is NonNullable<typeof p> => Boolean(p));
          if (!items.length) return null;
          return (
            <div key={i} className="mt-6 mb-10">
              {block.heading && (
                <h3 className="font-display text-xl font-semibold text-ink mb-2">{block.heading}</h3>
              )}
              {block.note && <p className="text-sm leading-relaxed text-ink-soft mb-4 max-w-2xl">{block.note}</p>}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          );
        })}
        <p className="text-xs text-ink-faint max-w-2xl">
          Prices are correct at the time of writing and change often; always check on the shop&apos;s own
          page before buying.
        </p>
      </article>

      <section className="px-5 pb-12 sm:px-8 md:px-14">
        <Link
          href={`/shop?journal=${post.slug}`}
          className="inline-block rounded-pill bg-terracotta px-7 py-3.5 font-display font-semibold text-card"
        >
          See these pieces in the shop
        </Link>
      </section>

      {more.length > 0 && (
        <section className="px-5 pb-16 sm:px-8 md:px-14">
          <h2 className="font-display text-2xl font-semibold text-ink mb-5">More from the Journal</h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl">
            {more.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/journal/${p.slug}`}
                  className="block h-full rounded-[24px] bg-card border border-line p-5 hover:shadow-lg transition-shadow"
                >
                  <span className="font-body font-bold text-xs tracking-widest uppercase text-terracotta">{p.kind}</span>
                  <p className="font-display text-lg font-semibold text-ink mt-1.5">{p.title}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Newsletter />
      <Footer />
    </div>
  );
}
