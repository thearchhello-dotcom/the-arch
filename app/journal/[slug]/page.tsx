import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import PatternBand from "@/components/PatternBand";
import Footer from "@/components/Footer";
import JournalPick from "@/components/JournalPick";
import PaletteArt from "@/components/PaletteArt";
import GarmentIcon from "@/components/GarmentIcon";
import Newsletter from "@/components/Newsletter";
import ProductCard from "@/components/ProductCard";
import { getPost, postProductIds, publishedPosts } from "@/data/journal";
import { publishedEdits } from "@/data/edits";
import { getProduct } from "@/data/products";
import { canShowImage } from "@/lib/affiliate";
import { popFor } from "@/lib/pops";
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

  // The four pieces whose photographs make the picture at the top: the ones the post
  // names, or the first four pieces in it.
  const heroPieces = (post.heroIds ?? pieces.map((p) => p.id))
    .slice(0, 4)
    .map((id) => getProduct(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  // "You might also like": three edits, Christmas gift edits first, then other
  // Christmas edits, then the rest, each group newest first. Chosen by rule, not by similarity.
  const rank = (e: (typeof publishedEdits)[number]) => {
    const xmas = e.season.toLowerCase().includes("christmas");
    return e.section === "gifts" && xmas ? 0 : xmas ? 1 : 2;
  };
  const alsoLike = publishedEdits
    .map((e, i) => ({ e, i }))
    .sort((a, b) => rank(a.e) - rank(b.e) || a.i - b.i)
    .slice(0, 3)
    .map((x) => x.e);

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

      {/* The top of the post: title, byline, then four of the pieces as the picture. */}
      <section className="over-pattern px-5 pt-10 pb-6 sm:px-8 sm:pt-16 md:px-14 flex flex-col gap-4 sm:gap-5 max-w-3xl">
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
        <h1 className="font-display text-[34px] sm:text-5xl md:text-[56px] font-semibold leading-[1.08] text-ink text-balance">
          {post.title}
        </h1>
        {publishedOn && (
          <p className="text-sm text-ink-faint">
            {publishedOn} &middot; Written by {site.owner}
            {updatedOn && <> &middot; updated {updatedOn}</>}
          </p>
        )}
      </section>

      {heroPieces.length > 0 && (
        <section className="px-5 pb-5 sm:px-8 md:px-14">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-xl">
            {heroPieces.map((p) => {
              const showImage = site.showProductImages && canShowImage(p.retailer) && p.imageUrl;
              return (
                <div
                  key={p.id}
                  className={`aspect-square rounded-[22px] overflow-hidden flex items-center justify-center ${
                    showImage ? "bg-white border border-line" : popFor(p.id)
                  }`}
                >
                  {showImage ? (
                    // The shop's own photograph, from where the shop hosts it (see ProductCard).
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.imageUrl}
                      alt={p.name}
                      loading="eager"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <GarmentIcon type={p.type} color="#4A372A" size={56} />
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Disclosure sits right under the picture and ABOVE the first affiliate link. */}
      <section className="px-5 pb-6 sm:px-8 md:px-14">
        <p className="max-w-[640px] text-sm italic leading-relaxed text-ink-soft">
          This post contains affiliate links. If you buy through them I may earn a small commission, at no extra
          cost to you.{" "}
          <Link href="/disclosure" className="not-italic text-terracotta font-semibold underline underline-offset-4">
            Full disclosure
          </Link>
          .
        </p>
      </section>

      <section className="px-5 pb-2 sm:px-8 md:px-14">
        <p className="max-w-[640px] text-lg leading-relaxed text-ink-soft">{post.intro ?? post.description}</p>
      </section>

      <article className="px-5 pb-10 sm:px-8 md:px-14">
        {post.body.map((block, i) => {
          if (block.type === "h2") {
            return (
              <h2 key={i} className="font-display text-[28px] font-semibold text-ink mt-12 mb-3 max-w-[640px]">
                {block.text}
              </h2>
            );
          }
          if (block.type === "h3") {
            return (
              <h3 key={i} className="font-display text-xl font-semibold text-ink mt-8 mb-2 max-w-[640px]">
                {block.text}
              </h3>
            );
          }
          if (block.type === "p") {
            return (
              <p key={i} className="leading-loose text-ink-soft mb-4 max-w-[640px]">
                {block.text}
              </p>
            );
          }
          if (block.type === "callout") {
            return (
              <aside
                key={i}
                className="my-10 max-w-2xl rounded-[24px] bg-[#8FA383]/20 border border-[#8FA383]/50 px-6 py-6 sm:px-8"
              >
                {block.heading && (
                  <h2 className="font-display text-2xl font-semibold text-ink mb-2">{block.heading}</h2>
                )}
                <p className="leading-relaxed text-ink">{block.text}</p>
              </aside>
            );
          }
          const items = block.ids.map((id) => getProduct(id)).filter((p): p is NonNullable<typeof p> => Boolean(p));
          if (!items.length) return null;
          return (
            <div key={i} className="mb-6">
              {block.heading && (
                <h3 className="font-display text-xl font-semibold text-ink mt-6 mb-2">{block.heading}</h3>
              )}
              {block.note && <p className="text-sm leading-relaxed text-ink-soft mb-4 max-w-[640px]">{block.note}</p>}
              {block.layout === "grid" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {items.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                items.map((product) => <JournalPick key={product.id} product={product} />)
              )}
            </div>
          );
        })}
        <p className="text-xs text-ink-faint max-w-[640px] mt-8">
          Prices and availability were correct at the time of writing and change often; always check on the
          shop&apos;s own page before buying.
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

      {alsoLike.length > 0 && (
        <section className="px-5 pb-16 sm:px-8 md:px-14">
          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
            <h2 className="font-body font-bold text-[11px] tracking-[0.22em] uppercase text-ink-soft">
              You might also like
            </h2>
            <Link
              href="/edits"
              className="font-body font-bold text-[11px] tracking-[0.18em] uppercase text-ink-soft hover:text-terracotta transition-colors"
            >
              See all edits
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-3 mt-6 max-w-4xl">
            {alsoLike.map((r) => (
              <Link key={r.slug} href={`/edits/${r.slug}`} className="group flex flex-col gap-3">
                <div className={`${popFor(r.slug)} rounded-[14px] p-2.5 sm:p-3 transition-transform duration-300 group-hover:-translate-y-1`}>
                  <div className="overflow-hidden rounded-[3px] shadow-[0_14px_34px_-22px_rgba(74,55,42,0.55)]">
                    {(r.cardImage ?? r.boardImage) ? (
                      <Image
                        src={(r.cardImage ?? r.boardImage) as string}
                        alt={`${r.title} mood board`}
                        width={1200}
                        height={1800}
                        sizes="(max-width: 640px) 90vw, 30vw"
                        className="w-full h-auto"
                      />
                    ) : (
                      <PaletteArt palette={r.palette} seed={r.slug} cream="#FBF6EA" className="w-full h-auto aspect-[2/3]" />
                    )}
                  </div>
                </div>
                <span className="font-display text-[17px] leading-tight font-semibold text-ink group-hover:text-terracotta transition-colors text-balance">
                  {r.title}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Newsletter />
      <Footer />
    </div>
  );
}
