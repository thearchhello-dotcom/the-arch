import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { edits } from "@/data/edits";
import { journalPosts } from "@/data/journal";
import { costOf, getProduct } from "@/data/products";
import { pinCopy, pinCopyForLook, pinCopyForPiece } from "@/lib/pinCopy";
import CopyButton from "@/components/CopyButton";
import { adCaption, adPin } from "@/lib/disclosure";
import { canShowImage } from "@/lib/affiliate";
import { site } from "@/lib/site";
import { socialUrl, type Social } from "@/lib/social";

/**
 * Your own back room. Every edit, with its three ready-made social images one
 * click away, so you never have to know or type a URL.
 *
 * Hidden from search engines and not in the navigation — it's a tool for you,
 * not a page for readers.
 */

export const metadata: Metadata = {
  title: "Studio",
  robots: { index: false, follow: false },
};

const SIZES = [
  { q: "", label: "Pinterest", note: "1200 × 1800" },
  { q: "?format=post", label: "Instagram post", note: "1080 × 1350" },
  { q: "?format=story", label: "Instagram story", note: "1080 × 1920" },
  { q: "?format=grid&border=terracotta", label: "Instagram 3:4 terracotta", note: "1080 × 1440" },
  { q: "?format=grid&border=mustard", label: "Instagram 3:4 mustard", note: "1080 × 1440" },
  { q: "?format=grid&border=sage", label: "Instagram 3:4 sage", note: "1080 × 1440" },
];

/** The link for each profile's bio: the /links page, tagged so visits and
 *  sales show which profile sent them. */
const BIO_LINKS: { social: Social; label: string }[] = [
  { social: "instagram", label: "Instagram" },
  { social: "tiktok", label: "TikTok" },
  { social: "pinterest", label: "Pinterest" },
];

export default function StudioPage() {
  return (
    <>
      <Header />

      <section className="px-5 pt-12 pb-6 sm:px-8 sm:pt-20 md:px-14 flex flex-col gap-5 max-w-2xl">
        <span className="font-body font-bold text-xs tracking-widest uppercase text-terracotta">
          Studio
        </span>
        <h1 className="font-display text-[30px] sm:text-4xl font-semibold leading-tight text-ink">
          Your social images
        </h1>
        <p className="text-lg leading-relaxed text-ink-soft">
          Every edit, ready to post. Click a size, then right-click the image and
          &ldquo;Save image as&rdquo;. The title, the outfit price and the branding are all filled
          in from the edit itself &mdash; you never type them.
        </p>
        <p className="text-sm text-ink-faint">
          This page is just for you. It isn&apos;t linked from the site and search engines are told
          to ignore it.
        </p>
      </section>

      <nav className="px-5 pb-6 sm:px-8 md:px-14 flex gap-2.5 max-w-3xl">
        <a href="#edits" className="font-body font-semibold text-sm px-4 py-2.5 rounded-pill bg-card border border-line text-ink hover:border-terracotta hover:text-terracotta transition-colors">
          Edits ({edits.length})
        </a>
        <a href="#journal" className="font-body font-semibold text-sm px-4 py-2.5 rounded-pill bg-card border border-line text-ink hover:border-terracotta hover:text-terracotta transition-colors">
          Journal ({journalPosts.length})
        </a>
      </nav>

      <section className="px-5 pb-10 sm:px-8 md:px-14 max-w-3xl">
        <div className="bg-card rounded-2xl p-5 sm:p-6 flex flex-col gap-3.5">
          <h2 className="font-display text-2xl font-semibold text-ink">Bio links</h2>
          <p className="text-sm text-ink-soft leading-relaxed">
            Paste each one into that profile&apos;s website box. They all open your links page with
            the newest edits, and each is tagged so you can see which profile sends the clicks and
            the sales.
          </p>
          {BIO_LINKS.map((b) => {
            const url = socialUrl("/links", b.social, "bio");
            return (
              <div key={b.social} className="flex flex-col gap-2 border-l-2 border-line pl-4">
                <p className="text-xs font-bold tracking-widest uppercase text-terracotta">{b.label}</p>
                <p className="text-sm text-ink-soft break-all">{url}</p>
                <div>
                  <CopyButton text={url} label="Copy link" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="edits" className="px-5 pb-10 sm:px-8 md:px-14 flex flex-col gap-4 max-w-3xl scroll-mt-24">
        <h2 className="font-display text-2xl font-semibold text-ink">Edits</h2>
        {[...edits]
          .sort((a, b) => Number(a.draft ?? false) - Number(b.draft ?? false))
          .map((edit) => {
            const pin = pinCopy(edit);
          // costOf is the same rule the edit page uses: an outfit adds up (sale prices
          // included), a shortlist is its cheapest piece. Adding every piece of a
          // shortlist together gave a figure nobody would ever pay.
          const totals = edit.looks
            .map((l) => costOf(l).from)
            .filter((t) => t > 0);
          const low = totals.length ? Math.min(...totals) : 0;

          return (
            <div key={edit.slug} className="bg-card rounded-2xl p-5 sm:p-6 flex flex-col gap-3.5">
              <div className="flex items-baseline justify-between flex-wrap gap-2">
                <h2 className="font-display text-lg font-semibold text-ink">
                  {edit.title}
                  {edit.draft && (
                    <span className="ml-2 align-middle text-[10px] font-body font-bold tracking-widest uppercase px-2 py-1 rounded-pill bg-ink text-card">
                      Draft
                    </span>
                  )}
                </h2>
                <span className="text-sm text-ink-faint">
                  {low > 0 ? `from £${low.toFixed(2)}` : "no prices yet"}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {[edit.boardImage, ...(edit.moreBoards ?? [])].flatMap((_, bi) =>
                  SIZES.filter((s) => !(edit.ginghamSides && s.q.startsWith("?format=grid"))).map((s) => (
                  <a
                    key={`${bi}-${s.label}`}
                    href={`/edits/${edit.slug}/pin${bi > 0 ? (s.q ? `${s.q}&board=${bi + 1}` : `?board=${bi + 1}`) : s.q}`}
                    target="_blank"
                    rel="noopener"
                    className="font-body font-semibold text-sm px-4 py-2.5 rounded-pill bg-cream border border-line text-ink hover:border-terracotta hover:text-terracotta transition-colors"
                  >
                    {bi > 0 ? `Board ${bi + 1}: ` : ""}{s.label} <span className="text-ink-faint font-normal">{s.note}</span>
                  </a>
                  ))
                )}
                {edit.ginghamSides && (
                  <a
                    href={`/edits/${edit.slug}/pin?format=grid`}
                    target="_blank"
                    rel="noopener"
                    className="font-body font-semibold text-sm px-4 py-2.5 rounded-pill bg-cream border border-line text-ink hover:border-terracotta hover:text-terracotta transition-colors"
                  >
                    Instagram 3:4 gingham <span className="text-ink-faint font-normal">1080 × 1440</span>
                  </a>
                )}
                {!edit.ginghamSides && edit.season?.toLowerCase().includes("christmas") && (
                  <a
                    href={`/edits/${edit.slug}/pin?format=grid&border=christmas`}
                    target="_blank"
                    rel="noopener"
                    className="font-body font-semibold text-sm px-4 py-2.5 rounded-pill bg-cream border border-line text-ink hover:border-terracotta hover:text-terracotta transition-colors"
                  >
                    Instagram 3:4 Christmas <span className="text-ink-faint font-normal">1080 × 1440</span>
                  </a>
                )}
                <Link
                  href={`/edits/${edit.slug}`}
                  className="font-body font-semibold text-sm px-4 py-2.5 rounded-pill text-ink-soft hover:text-terracotta transition-colors"
                >
                  View the edit &rarr;
                </Link>
              </div>

              {/* The wording for the pin, generated from this edit so the
                  price in it cannot drift from the price on the board. */}
              <details className="border-t border-line pt-3.5">
                <summary className="cursor-pointer font-body font-semibold text-sm text-ink-soft hover:text-terracotta transition-colors">
                  Pinterest wording
                </summary>
                <div className="flex flex-col gap-3 pt-3.5">
                  <p className="text-sm font-semibold text-ink leading-snug">{pin.title}</p>
                  <p className="text-sm text-ink-soft leading-relaxed">{adPin(pin.description)}</p>
                  <p className="text-sm text-ink-faint">{pin.tags}</p>
                  <p className="text-sm text-ink-soft break-all">
                    <span className="font-semibold text-ink">Link: </span>
                    {pin.url}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <CopyButton text={pin.title} label="Copy title" />
                    <CopyButton text={adPin(pin.description)} label="Copy description" />
                    <CopyButton text={pin.url} label="Copy link" />
                    <CopyButton text={pin.full} label="Copy the lot" />
                  </div>
                </div>
              </details>

              {edit.instagram && (
                <details className="border-t border-line pt-3.5">
                  <summary className="cursor-pointer font-body font-semibold text-sm text-ink-soft hover:text-terracotta transition-colors">
                    Instagram caption
                  </summary>
                  <div className="flex flex-col gap-3 pt-3.5">
                    <p className="text-sm text-ink-soft leading-relaxed whitespace-pre-line">{adCaption(edit.instagram)}</p>
                    <div>
                      <CopyButton text={adCaption(edit.instagram)} label="Copy caption" />
                    </div>
                  </div>
                </details>
              )}

              {edit.pieceCaptions && edit.pieceCaptions.length > 0 && (
                <details className="border-t border-line pt-3.5">
                  <summary className="cursor-pointer font-body font-semibold text-sm text-ink-soft hover:text-terracotta transition-colors">
                    Single piece captions ({edit.pieceCaptions.length})
                  </summary>
                  <div className="flex flex-col gap-5 pt-4">
                    {edit.pieceCaptions.map((pc) => (
                      <div key={pc.label} className="flex flex-col gap-2.5 border-l-2 border-line pl-4">
                        <p className="text-xs font-bold tracking-widest uppercase text-terracotta">{pc.label}</p>
                        <p className="text-sm text-ink-soft leading-relaxed whitespace-pre-line">{adCaption(pc.caption)}</p>
                        <div>
                          <CopyButton text={adCaption(pc.caption)} label="Copy caption" />
                        </div>
                      </div>
                    ))}
                  </div>
                </details>
              )}

              {edit.tiktok && (
                <details className="border-t border-line pt-3.5">
                  <summary className="cursor-pointer font-body font-semibold text-sm text-ink-soft hover:text-terracotta transition-colors">
                    TikTok caption
                  </summary>
                  <div className="flex flex-col gap-3 pt-3.5">
                    {edit.tiktokHook && (
                      <p className="text-sm text-ink">
                        <span className="font-semibold">On the video: </span>
                        {edit.tiktokHook}
                      </p>
                    )}
                    <p className="text-sm text-ink-soft leading-relaxed whitespace-pre-line">{adCaption(edit.tiktok)}</p>
                    <div className="flex flex-wrap gap-2.5">
                      <CopyButton text={adCaption(edit.tiktok)} label="Copy caption" />
                      {edit.tiktokHook && <CopyButton text={edit.tiktokHook} label="Copy video text" />}
                    </div>
                  </div>
                </details>
              )}

              {/* One pin per outfit. Pinterest rewards several distinct
                  pins over one perfect one, and all four land on the same
                  page — so an edit with four looks is four chances to be
                  found for the price of one piece of work. */}
              {edit.pins && edit.pins.length > 0 && (
                <details className="border-t border-line pt-3.5">
                  <summary className="cursor-pointer font-body font-semibold text-sm text-ink-soft hover:text-terracotta transition-colors">
                    Pinterest pins ({edit.pins.length})
                  </summary>
                  <div className="flex flex-col gap-5 pt-4">
                    {edit.pins.map((pin) => {
                      const url = socialUrl(`/edits/${edit.slug}`, "pinterest", "pin");
                      return (
                        <div key={pin.label} className="flex flex-col gap-2.5 border-l-2 border-line pl-4">
                          <p className="text-xs font-bold tracking-widest uppercase text-terracotta">{pin.label}</p>
                          <p className="text-sm font-semibold text-ink leading-snug">{pin.title}</p>
                          <p className="text-sm text-ink-soft leading-relaxed">{adPin(pin.description)}</p>
                          <p className="text-sm text-ink-faint">{pin.tags}</p>
                          <p className="text-sm text-ink-soft break-all">
                            <span className="font-semibold text-ink">Link: </span>
                            {url}
                          </p>
                          <div className="flex flex-wrap gap-2.5">
                            <CopyButton text={pin.title} label="Copy title" />
                            <CopyButton text={adPin(pin.description)} label="Copy description" />
                            <CopyButton text={url} label="Copy link" />
                            <CopyButton text={`${pin.title}\n\n${adPin(pin.description)}\n\n${pin.tags}\n\n${url}`} label="Copy the lot" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </details>
              )}

              {/* One pin for every single piece, generated, so there are plenty
                  to post. Each points people at the whole edit on the site. */}
              {(() => {
                const ids = [...new Set(edit.looks.flatMap((l) => l.productIds))];
                const pieces = ids.map((id) => getProduct(id)).filter(Boolean) as NonNullable<ReturnType<typeof getProduct>>[];
                if (pieces.length < 2) return null;
                return (
                  <details className="border-t border-line pt-3.5">
                    <summary className="cursor-pointer font-body font-semibold text-sm text-ink-soft hover:text-terracotta transition-colors">
                      One pin per piece ({pieces.length})
                    </summary>
                    <div className="flex flex-col gap-5 pt-4">
                      {pieces.map((p) => {
                        const pp = pinCopyForPiece(edit, p);
                        return (
                          <div key={p.id} className="flex flex-col gap-2.5 border-l-2 border-line pl-4">
                            <p className="text-sm font-semibold text-ink leading-snug">{pp.title}</p>
                            <p className="text-sm text-ink-soft leading-relaxed">{pp.description}</p>
                            <p className="text-sm text-ink-faint">{pp.tags}</p>
                            <div className="flex flex-wrap gap-2.5">
                              <CopyButton text={pp.title} label="Copy title" />
                              <CopyButton text={pp.description} label="Copy description" />
                              <CopyButton text={pp.url} label="Copy link" />
                              <CopyButton text={pp.full} label="Copy the lot" />
                              {site.showProductImages && canShowImage(p.retailer) && p.imageUrl && (
                                <a
                                  href={`/edits/${edit.slug}/pin?piece=${p.id}`}
                                  target="_blank"
                                  rel="noopener"
                                  className="font-body font-semibold text-sm px-4 py-2.5 rounded-pill bg-cream border border-line text-ink hover:border-terracotta hover:text-terracotta transition-colors"
                                >
                                  Pin picture <span className="text-ink-faint font-normal">1200 \u00d7 1800</span>
                                </a>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </details>
                );
              })()}

              {!edit.pins && edit.looks.some((l) => l.productIds.length > 0) && (
                <details className="border-t border-line pt-3.5">
                  <summary className="cursor-pointer font-body font-semibold text-sm text-ink-soft hover:text-terracotta transition-colors">
                    One pin per outfit ({edit.looks.filter((l) => l.productIds.length > 0).length})
                  </summary>
                  <div className="flex flex-col gap-5 pt-4">
                    {edit.looks
                      .filter((l) => l.productIds.length > 0)
                      .map((look) => {
                        const lp = pinCopyForLook(edit, look);
                        return (
                          <div key={look.label} className="flex flex-col gap-2.5 border-l-2 border-line pl-4">
                            <p className="text-sm font-semibold text-ink leading-snug">{lp.title}</p>
                            <p className="text-sm text-ink-soft leading-relaxed">{lp.description}</p>
                            <p className="text-sm text-ink-faint">{lp.tags}</p>
                            <div className="flex flex-wrap gap-2.5">
                              <CopyButton text={lp.title} label="Copy title" />
                              <CopyButton text={lp.full} label="Copy the lot" />
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </details>
              )}

              {!edit.boardImage && (
                <p className="text-xs text-ink-faint leading-relaxed">
                  No Canva board yet &mdash; these use the edit&apos;s colours instead. Save your
                  board into <code>public/edits/</code> and set <code>boardImage</code> to use it.
                </p>
              )}
            </div>
          );
        })}
      </section>

      {/* The Journal: gift guides and any other posts. No picture generator
          for these yet, so each one gets its wording to copy. */}
      <section id="journal" className="px-5 pb-16 sm:px-8 md:px-14 flex flex-col gap-4 max-w-3xl scroll-mt-24">
        <h2 className="font-display text-2xl font-semibold text-ink">Journal</h2>
        {journalPosts.length === 0 && (
          <p className="text-sm text-ink-faint">No posts yet.</p>
        )}
        {journalPosts.map((post) => {
          const url = `https://thearchedits.co.uk/journal/${post.slug}`;
          const pinUrl = socialUrl(`/journal/${post.slug}`, "pinterest", "pin");
          const pinTitle = post.searchTitle ?? post.title;
          const pinDescription = adPin(post.description);
          const pinTags = "#giftguide #christmasgifts #babygifts #kidsfashion #ukmum";
          const pinAll = `${pinTitle}\n\n${pinDescription}\n\n${pinTags}\n\n${pinUrl}`;
          return (
            <div key={post.slug} className="bg-card rounded-2xl p-5 sm:p-6 flex flex-col gap-3.5">
              <div className="flex items-baseline justify-between flex-wrap gap-2">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {post.title}
                  {post.draft && (
                    <span className="ml-2 align-middle text-[10px] font-body font-bold tracking-widest uppercase px-2 py-1 rounded-pill bg-ink text-card">
                      Draft
                    </span>
                  )}
                </h3>
                <span className="text-sm text-ink-faint">{post.kind}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <CopyButton text={url} label="Copy link" />
                <Link
                  href={`/journal/${post.slug}`}
                  className="font-body font-semibold text-sm px-4 py-2.5 rounded-pill text-ink-soft hover:text-terracotta transition-colors"
                >
                  View the post &rarr;
                </Link>
              </div>

              <details className="border-t border-line pt-3.5">
                <summary className="cursor-pointer font-body font-semibold text-sm text-ink-soft hover:text-terracotta transition-colors">
                  Pinterest wording
                </summary>
                <div className="flex flex-col gap-3 pt-3.5">
                  <p className="text-sm font-semibold text-ink leading-snug">{pinTitle}</p>
                  <p className="text-sm text-ink-soft leading-relaxed">{pinDescription}</p>
                  <p className="text-sm text-ink-faint">{pinTags}</p>
                  <p className="text-sm text-ink-soft break-all">
                    <span className="font-semibold text-ink">Link: </span>
                    {pinUrl}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <CopyButton text={pinTitle} label="Copy title" />
                    <CopyButton text={pinDescription} label="Copy description" />
                    <CopyButton text={pinUrl} label="Copy link" />
                    <CopyButton text={pinAll} label="Copy the lot" />
                  </div>
                </div>
              </details>

              {post.instagram && (
                <details className="border-t border-line pt-3.5">
                  <summary className="cursor-pointer font-body font-semibold text-sm text-ink-soft hover:text-terracotta transition-colors">
                    Instagram caption
                  </summary>
                  <div className="flex flex-col gap-3 pt-3.5">
                    <p className="text-sm text-ink-soft leading-relaxed whitespace-pre-line">{adCaption(post.instagram)}</p>
                    <div>
                      <CopyButton text={adCaption(post.instagram)} label="Copy caption" />
                    </div>
                  </div>
                </details>
              )}

              {post.tiktok && (
                <details className="border-t border-line pt-3.5">
                  <summary className="cursor-pointer font-body font-semibold text-sm text-ink-soft hover:text-terracotta transition-colors">
                    TikTok caption
                  </summary>
                  <div className="flex flex-col gap-3 pt-3.5">
                    {post.tiktokHook && (
                      <p className="text-sm text-ink">
                        <span className="font-semibold">On the video: </span>
                        {post.tiktokHook}
                      </p>
                    )}
                    <p className="text-sm text-ink-soft leading-relaxed whitespace-pre-line">{adCaption(post.tiktok)}</p>
                    <div className="flex flex-wrap gap-2.5">
                      <CopyButton text={adCaption(post.tiktok)} label="Copy caption" />
                      {post.tiktokHook && <CopyButton text={post.tiktokHook} label="Copy video text" />}
                    </div>
                  </div>
                </details>
              )}
            </div>
          );
        })}
      </section>

      <Footer />
    </>
  );
}
