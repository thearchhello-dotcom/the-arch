import { notFound } from "next/navigation";
import { Doodle, DoodleUnderline } from "@/components/Doodles";
import { popFor } from "@/lib/pops";
import { affiliateHref, canShowImage } from "@/lib/affiliate";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import PatternBand from "@/components/PatternBand";
import Footer from "@/components/Footer";
import GarmentIcon from "@/components/GarmentIcon";
import DisclosureNote from "@/components/DisclosureNote";
import AffiliateLink from "@/components/AffiliateLink";
import PieceCode from "@/components/PieceCode";
import Newsletter from "@/components/Newsletter";
import PaletteArt from "@/components/PaletteArt";
import EditNote from "@/components/EditNote";
import ShareButtons from "@/components/ShareButtons";
import ListMakerLink from "@/components/ListMakerLink";
import OurList from "@/components/OurList";
import { listRows } from "@/lib/listRows";
import StickyShopBar from "@/components/StickyShopBar";
import { deliveryCheckedAt, freeDelivery } from "@/lib/delivery";
import { getEdit, publishedEdits } from "@/data/edits";
import { shownListMakers } from "@/data/listMakers";
import { site } from "@/lib/site";
import { pinCopy } from "@/lib/pinCopy";
import { capitalise, editMoney, editShareTitle } from "@/lib/social";
import { costOf, getProduct, priceOf } from "@/data/products";
import type { Product } from "@/lib/types";

/** "Baby Girl" becomes "baby-girl": the address of that look on the page. */
function lookId(label: string): string {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function generateStaticParams() {
  return publishedEdits.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const edit = getEdit(slug);
  if (!edit) return { title: "Edit" };
  // The search title leads in search results, because it is what a parent
  // actually typed. When the page is shared, the edit's own name leads with
  // the total straight after it ("Easter outfit, £38.50 all in").
  //
  // Next does not merge openGraph with the site-wide one in layout.tsx, so
  // everything a link preview and a Pinterest rich pin need is set here:
  // type, url, site name and dates as well as the title and picture.
  const shareTitle = editShareTitle(edit);
  const image = edit.shareImage ?? edit.boardImage ?? "/logo-the-arch-square-dot.png";
  const searchMoney = editMoney(edit);
  return {
    // The money goes on the end of the search title as well ("Matching Grinch
    // pyjamas for baby and adults, £26.50 all in"), worked out from the
    // pieces so it is always the live figure. Search titles are kept to about
    // 45 characters so the whole line, money included, fits before Google
    // cuts it off at about 60.
    title: searchMoney ? `${edit.searchTitle ?? edit.title}, ${searchMoney}` : edit.searchTitle ?? edit.title,
    description: edit.description,
    openGraph: {
      type: "article",
      url: `/edits/${edit.slug}`,
      siteName: site.name,
      locale: "en_GB",
      title: shareTitle,
      description: edit.description,
      images: [image],
      ...(edit.published ? { publishedTime: edit.published } : {}),
      ...(edit.updated ?? edit.published ? { modifiedTime: (edit.updated ?? edit.published) as string } : {}),
      authors: [site.owner],
    },
    // Without this, a link shared on X fell back to the site-wide card: the
    // logo and the general tagline instead of this edit's board and name.
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: edit.description,
      images: [image],
    },
  };
}


function channels(hex: string): [number, number, number] | null {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Mix towards white, so a strong palette colour can sit behind an icon
 *  without overpowering it. */
function soften(hex: string, amount: number): string {
  const c = channels(hex);
  if (!c) return hex;
  const [r, g, b] = c.map((v) => Math.round(v + (255 - v) * amount));
  return `rgb(${r}, ${g}, ${b})`;
}

/** Mix towards black. Needed because some palette colours are already very
 *  pale — a cream icon on a cream tile would be invisible. */
function deepen(hex: string, amount: number): string {
  const c = channels(hex);
  if (!c) return hex;
  const [r, g, b] = c.map((v) => Math.round(v * (1 - amount)));
  return `rgb(${r}, ${g}, ${b})`;
}

export default async function EditPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const edit = getEdit(slug);
  if (!edit) notFound();

  // Two or more boards sit side by side in a row (swipe on a phone) instead of
  // in one long list beside the text.
  const manyBoards = (edit.moreBoards?.length ?? 0) > 0;

  const url = `${site.domain}/edits/${edit.slug}`;

  // "23 September 2026". Shown under the title and used in the Article data,
  // from the same field, so the visible date and the machine-readable one can
  // never disagree.
  const longDate = (iso?: string) =>
    iso
      ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
      : null;
  const publishedOn = longDate(edit.published);
  const updatedOn = edit.updated && edit.updated !== edit.published ? longDate(edit.updated) : null;

  // Every piece in the edit, once, for the ItemList. Named and linked to the
  // shop's own page and nothing more: no price, no Offer, no rating. The Arch
  // is not the seller, and marking it up as one is exactly what Mark's playbook
  // warns against.
  const pieces = [
    ...new Map(
      edit.looks
        .flatMap((l) => l.productIds.map(getProduct))
        .filter(Boolean)
        .map((p) => [p!.id, p!] as const)
    ).values(),
  ];

  // What the headline price covers: the extras are not in it.
  const counted = edit.wholeTotal
    ? new Set(edit.looks.filter((l) => !l.optional).flatMap((l) => l.productIds)).size
    : pieces.length;

  const modified = edit.updated ?? edit.published;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: edit.title,
        ...(edit.searchTitle ? { alternativeHeadline: edit.searchTitle } : {}),
        description: edit.description,
        url,
        mainEntityOfPage: url,
        inLanguage: "en-GB",
        ...((edit.shareImage ?? edit.boardImage) ? { image: `${site.domain}${edit.shareImage ?? edit.boardImage}` } : {}),
        ...(edit.published ? { datePublished: edit.published } : {}),
        ...(modified ? { dateModified: modified } : {}),
        author: { "@id": `${site.domain}/#gemma` },
        publisher: { "@id": `${site.domain}/#organization` },
        isPartOf: { "@id": `${site.domain}/#website` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#pieces`,
        name: `The pieces in ${edit.title}`,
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
          { "@type": "ListItem", position: 2, name: "The edits", item: `${site.domain}/edits` },
          { "@type": "ListItem", position: 3, name: edit.title, item: url },
        ],
      },
    ],
  };

  // More edits, chosen by position rather than similarity. Each edit links to
  // the next four in the list and the list wraps round, so every edit receives
  // exactly four links from its neighbours. Mark's warning is the reason: a
  // "most similar" module breaks ties the same way every time and ends up
  // pointing every page at the same few favourites, leaving the rest with
  // nothing linking to them, which is how pages go uncrawled.
  const moneyRaw = editMoney(edit);
  const money = moneyRaw ? capitalise(moneyRaw) : undefined;
  const firstLook = edit.looks.find((l) => l.productIds.length > 0)?.label;

  const ring = publishedEdits.filter((e) => e.slug !== edit.slug);
  const at = Math.max(0, publishedEdits.findIndex((e) => e.slug === edit.slug));
  const related =
    ring.length <= 4 ? ring : [0, 1, 2, 3].map((k) => ring[(at + k) % ring.length]);

  // The board. A Canva mood board if one exists; otherwise the edit draws
  // itself from its own palette, which is a finished look in its own right.
  const boardSection = (extra: string) => (
      <section className={`${extra} ${manyBoards ? "px-5 pb-12 sm:px-8 sm:pb-14 md:px-14" : "px-5 pb-12 sm:px-8 sm:pb-14 md:px-14 lg:col-start-2 lg:row-start-1 lg:row-span-4 lg:px-0 lg:pt-16"}`}>
        <span className="font-body font-bold text-xs tracking-widest uppercase text-terracotta block mb-4">
          The Board
        </span>
        {/* A mount, not just an image. The boards are cream and so is the page,
            so without a frame the artwork bleeds into the background and stops
            reading as a thing you could pin. The deeper mount plus a hairline
            and a soft shadow give it an edge to sit against. */}
        <div className={manyBoards ? "flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-4" : "flex flex-wrap gap-6"}>
        {[edit.boardImage, ...(edit.moreBoards ?? [])].map((board, bi) => (
        <div key={board ?? "palette"} className={`${manyBoards ? "shrink-0 snap-start w-[78%] sm:w-[46%] lg:w-[31%]" : "w-full max-w-[480px]"} rounded-[28px] ${popFor(edit.slug)} p-3 sm:p-4 shadow-[0_20px_44px_-26px_rgba(74,55,42,0.5)]`}>
          {board ? (
            <Image
              src={board}
              alt={`${edit.title} mood board${bi > 0 ? ` ${bi + 1}` : ""}`}
              width={1200}
              height={1800}
              className="w-full h-auto rounded-[18px] border border-line"
            />
          ) : (
            <PaletteArt
              palette={edit.palette}
              seed={edit.slug}
              cream="#FBF6EA"
              className="w-full h-auto aspect-[4/5] rounded-[18px] border border-line"
            />
          )}
        </div>
        ))}
        </div>
        {/* Under the board, because the board is what gets pinned. */}
        <ShareButtons
          url={url}
          title={editShareTitle(edit)}
          pinDescription={pinCopy(edit).description}
          pinImage={`${url}/pin`}
          id={edit.slug}
          className="mt-5"
        />
      </section>
  );

  return (
    <div className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <PatternBand className="h-[320px]" />

      {/* Impossible to see on the live site — drafts 404 there. This is purely
          so you can't mistake a work-in-progress for a published edit. */}
      {edit.draft && (
        <div className="px-5 pt-6 sm:px-8 md:px-14">
          <p className="max-w-2xl text-sm bg-ink text-card rounded-2xl px-5 py-4">
            <strong className="font-semibold">Draft — only visible to you.</strong> Planned for{" "}
            {edit.plannedFor ?? "a future week"}. It won&apos;t appear on the live site, in the
            sitemap, or anywhere else until you delete <code>draft: true</code> from this edit in{" "}
            <code>data/edits.ts</code>.
          </p>
        </div>
      )}

      {/* A wash of this edit's own first colour across the top of the page, so
          each edit feels like its own thing rather than a template with the
          words swapped out. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[520px] -z-10 pointer-events-none"
        style={{
          background: `linear-gradient(to bottom, ${soften(edit.palette[0] ?? "#B7A695", 0.82)}, var(--color-cream))`,
        }}
      />

      {/* On a wide screen the title and text sit on the left and the board(s) on the
          right, so the top of the page is not half empty. On a phone there is no
          room beside the text, so everything stacks in reading order as before. */}
      <div className={manyBoards ? "" : "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-x-12 lg:pr-14 xl:gap-x-20"}>
      <section className="over-pattern px-5 pt-10 pb-8 sm:px-8 sm:pt-16 md:px-14 flex flex-col gap-4 sm:gap-5 max-w-2xl lg:col-start-1 lg:row-start-1">
        {/* A real breadcrumb, matching the BreadcrumbList above: where this
            page sits, and a way back up for anyone who arrived from Pinterest
            straight onto an edit. */}
        <nav aria-label="Breadcrumb" className="font-body font-bold text-xs tracking-widest uppercase text-terracotta">
          <ol className="flex flex-wrap items-center gap-x-2">
            <li>
              <Link href="/" className="hover:underline underline-offset-4">Home</Link>
            </li>
            <li aria-hidden="true">&rsaquo;</li>
            <li>
              <Link href="/edits" className="hover:underline underline-offset-4">The edits</Link>
            </li>
            <li aria-hidden="true">&middot;</li>
            <li className="text-ink-faint">{edit.season}</li>
          </ol>
        </nav>
        <h1 className="font-display text-[30px] sm:text-4xl md:text-[44px] font-semibold text-ink">{edit.title}</h1>
        <DoodleUnderline colour="gold" width={150} className="-mt-3" />
        {edit.searchTitle && (
          <p className="-mt-2 font-display text-lg sm:text-xl font-semibold text-ink-soft">{edit.searchTitle}</p>
        )}
        {/* The money and the way to the pieces, straight under the name. On a
            phone the pieces used to start three screens down, below notes and
            boards; this gets a parent from the title to the shop in one tap. */}
        {(money || firstLook) && (
          <div className="flex flex-wrap items-center gap-3">
            {money && (
              <span className="font-display text-xl sm:text-2xl font-semibold text-ink bg-pop-sun/80 rounded-pill px-5 py-2">
                {money}
              </span>
            )}
            {firstLook && (
              <a
                href={`#${lookId(firstLook)}`}
                className="font-display font-semibold text-[15px] px-6 py-2.5 rounded-pill bg-ink text-cream transition-transform hover:-translate-y-0.5"
              >
                Shop the {counted} pieces &darr;
              </a>
            )}
            {edit.ourList && (
              <a href="#our-list" className="font-display font-semibold text-[15px] text-ink underline underline-offset-4 hover:text-terracotta">
                Make it your list
              </a>
            )}
            {edit.ourList && edit.printExtras && (
              <a href="#free-printable" className="font-display font-semibold text-[15px] text-ink underline underline-offset-4 hover:text-terracotta">
                Get the free printable
              </a>
            )}
          </div>
        )}
        {shownListMakers.filter((m) => m.edit === edit.slug).map((m) => (
          <ListMakerLink key={m.slug} maker={m} />
        ))}
        <p className="text-ink-soft leading-relaxed">{edit.description}</p>
        {edit.intro && <p className="text-ink-soft leading-relaxed">{edit.intro}</p>}
        {edit.introLink && (
          <Link href={edit.introLink.href} className="self-start font-semibold text-ink underline underline-offset-4">
            {edit.introLink.text}
          </Link>
        )}
        {edit.offer && (
          <p className="rounded-2xl bg-pop-sun/80 px-5 py-3.5 text-[15px] leading-snug font-semibold text-ink">
            {edit.offer}
          </p>
        )}
        {publishedOn && (
          <p className="text-sm text-ink-faint">
            Styled by {site.owner} in Cumbria &middot; {publishedOn}
            {updatedOn && <> &middot; updated {updatedOn}</>}
          </p>
        )}
        <div className="hidden sm:flex items-center gap-3">
          {edit.palette.map((hex) => (
            <div
              key={hex}
              className="w-10 h-10 rounded-[10px]"
              style={{ background: hex, border: hex === "#F7F1E3" ? "1px solid rgba(91,71,53,0.18)" : "none" }}
            />
          ))}
        </div>
      </section>

      {/* Disclosure sits ABOVE the first affiliate link, not in the footer —
          UK CMA/ASA guidance is that it has to be seen before the click. */}
      <section className="px-5 pb-6 sm:pb-10 sm:px-8 md:px-14 lg:col-start-1 lg:row-start-2">
        <DisclosureNote compact className="max-w-2xl" />
      </section>

      {/* Where each look is. An edit with two or more looks (baby and toddler,
          or four outfits) puts the later ones a long way down the page, and
          nobody should have to scroll to find out they exist. */}
      {edit.looks.length > 1 && (
        <nav aria-label="Jump to a look" className="px-5 pb-8 sm:px-8 md:px-14 flex flex-wrap items-center gap-2.5 lg:col-start-1 lg:row-start-3 lg:self-start">
          <span className="font-body font-bold text-xs tracking-widest uppercase text-terracotta mr-1">
            Jump to
          </span>
          {edit.looks.map((look) => (
            <a
              key={look.label}
              href={`#${lookId(look.label)}`}
              className="font-display text-sm font-semibold px-5 py-2.5 rounded-pill bg-card text-ink border border-line hover:border-terracotta hover:text-terracotta transition-colors"
            >
              {look.label}
              <span className="ml-2 font-body font-normal text-ink-faint">
                {look.productIds.length} pieces
              </span>
            </a>
          ))}
        </nav>
      )}

      {/* The boards. On a wide screen they sit beside the text as before. On a
          phone they come after the pieces, so the shop buttons are near the
          top; the pieces are what a parent came to buy. */}
      {/* Tick list edits show the boards before the list on phones too. */}
      {boardSection(edit.ourList || edit.boardsFirst ? "pt-6 lg:pt-0" : "hidden lg:block")}
      </div>

      {edit.looks.map((look) => {
        const items = look.productIds.map(getProduct).filter(Boolean) as NonNullable<
          ReturnType<typeof getProduct>
        >[];
        const cost = costOf(look);
        const shortlist = cost.kind === "shortlist";

        // When a whole outfit comes from one shop it's one delivery charge and
        // one returns slip if the sizing is off, which is the bit a parent
        // actually weighs up. Worked out from the products rather than typed,
        // so it can't drift — and it stays quiet when the outfit is mixed
        // rather than announcing the bad news.
        // Only meaningful for an outfit. On a shortlist you're buying one
        // thing, so "one delivery" says nothing.
        const shops = new Set(items.map((p) => p.retailer));
        const oneShop = !shortlist && items.length > 1 && shops.size === 1 ? items[0].retailer : null;
        const pal = edit.palette.length ? edit.palette : ["#B7A695", "#8FA383", "#C96849"];
        const tint = (i: number) => soften(pal[i % pal.length], 0.74);
        const ink = (i: number) => deepen(pal[i % pal.length], 0.35);

        return (
          <section key={look.label} id={lookId(look.label)} className="scroll-mt-24 px-5 pt-6 pb-10 sm:px-8 md:px-14">
            <div className="flex items-baseline justify-between flex-wrap gap-3 mb-5">
              <div className="flex items-baseline gap-3 flex-wrap">
                <h2 className="font-display text-2xl font-semibold text-ink">{look.label}</h2>
                <Doodle kind="star" colour="gold" size={20} rotate={10} filled className="self-center" />
                {look.ages && (
                  <span className="text-[11px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-pill bg-card text-ink-soft border border-line">
                    {look.ages}
                  </span>
                )}
              </div>
              <span className="text-sm text-ink-faint">
                {items.length} piece{items.length === 1 ? "" : "s"}
                {/* A look without a total strip still says what it costs. */}
                {look.hideTotal && cost.from > 0 && (
                  <span className="font-semibold text-ink">
                    {" "}&middot; {cost.from === cost.to ? `£${cost.from.toFixed(2)}` : `£${cost.from.toFixed(2)} to £${cost.to.toFixed(2)}`}
                  </span>
                )}
              </span>
            </div>

            {items.length === 0 ? (
              // A scaffolded look with no pieces in it yet. Only reachable
              // locally, since an edit in this state is still a draft.
              <div className="rounded-2xl border-2 border-dashed border-taupe/60 px-8 py-10 text-center">
                <p className="font-display text-base font-semibold text-ink mb-1">
                  No pieces added yet
                </p>
                <p className="text-sm text-ink-soft">
                  Add them to <code className="text-xs">data/products.ts</code>, then list their ids
                  under this look in <code className="text-xs">data/edits.ts</code>.
                </p>
              </div>
            ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {items.map((item, i) => (
                <div
                  key={item.id}
                  className="group/item bg-card rounded-2xl p-4 flex flex-col gap-2.5"
                >
                  {/* Tinted from this edit's own palette, cycling through it, so
                      the row of pieces reads as one coordinated outfit rather
                      than a grid of identical grey boxes. */}
                  {/* A real photograph when the shop has approved Gemma (the
                      same rule as the shop page, in canShowImage) and one is
                      stored; otherwise the icon on the palette arch. */}
                  {site.showProductImages && canShowImage(item.retailer) && item.imageUrl ? (
                    <div className="h-36 rounded-[14px] bg-white flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover/item:-translate-y-0.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div
                      className="h-36 flex items-end justify-center pb-5 transition-transform duration-300 group-hover/item:-translate-y-0.5"
                      style={{ background: tint(i), borderRadius: "999px 999px 14px 14px" }}
                    >
                      <GarmentIcon type={item.type} color={ink(i)} size={38} />
                    </div>
                  )}
                  <span className="w-fit text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-pill bg-footer text-ink-soft">
                    {item.retailer}
                  </span>
                  <span className="text-sm font-semibold text-ink">{item.name}</span>
                  {/* Gemma's own line about this piece, when the edit has one. */}
                  {edit.pieceNotes?.[item.id] ? (
                    <p className="text-sm leading-relaxed text-ink-soft flex-1">
                      {edit.pieceNotes[item.id]}
                    </p>
                  ) : (
                    <span className="flex-1" />
                  )}
                  {/* priceOf, not item.price. A sale item was printing the
                      price it used to be while the total below used the price
                      it is, so the pieces on screen did not add up to the
                      figure underneath them — on the one site whose whole
                      claim is that the figure is real. */}
                  <span className="text-sm font-bold text-ink">
                    £{priceOf(item).toFixed(2)}
                    {item.priceTo && item.priceTo > priceOf(item) ? ` – £${item.priceTo.toFixed(2)}` : null}
                    {item.onSale && item.salePrice && (
                      <span className="ml-1.5 text-xs font-medium text-ink-faint line-through">
                        £{item.price.toFixed(2)}
                      </span>
                    )}
                  </span>
                  <PieceCode retailer={item.retailer} productId={item.id} />
                  <AffiliateLink
                    href={affiliateHref(item, `edit-${edit.slug}`)}
                    retailer={item.retailer}
                    productId={item.id}
                    source={`edit-${edit.slug}`}
                    className="mt-1"
                  />
                </div>
              ))}
            </div>
            )}

            {/* The outfit total — the thing no competitor shows, so it gets to
                be a headline rather than a caption. */}
            {items.length > 0 && !look.hideTotal && (
              <div className="mt-5 bg-ink text-card rounded-[22px] px-7 py-5 flex items-center justify-between flex-wrap gap-3">
                <div className="flex flex-col">
                  <span className="font-body font-bold text-[11px] tracking-widest uppercase opacity-70">
                    {shortlist ? (look.choose === "" ? "The range" : `Pick ${look.choose ?? "one"}`) : `The whole ${look.noun ?? "outfit"}`}
                  </span>
                  <span className="text-sm opacity-80">
                    {shortlist
                      ? look.perPiece
                        ? `${look.label} · ${items.length} pieces`
                        : `${look.label} · ${items.length} to choose from`
                      : look.perPiece
                        ? `${items.length} pieces · each from £${Math.min(...items.map((p) => priceOf(p))).toFixed(2)} to £${Math.max(...items.map((p) => p.priceTo ?? priceOf(p))).toFixed(2)}`
                        : items.length === 1
                          ? look.label
                          : `${look.label} · ${items.length} pieces`}
                  </span>
                  {/* Says why the number is a "from" rather than leaving a
                      reader to wonder whether it is a hedge. */}
                  {!shortlist && cost.to !== cost.from && (
                    <span className="text-sm opacity-80">
                      {look.perPiece ? "Children's and baby sizes are priced by size" : look.noun === "uniform" ? "Bigger sizes cost more" : "Some pieces priced by size"} &middot; up to £{cost.to.toFixed(2)}
                    </span>
                  )}
                  {oneShop && (
                    <span className="text-sm opacity-80">
                      All from {oneShop} &middot; one delivery
                    </span>
                  )}
                </div>
                <span className="font-display text-3xl font-semibold flex items-center gap-3">
                  <Doodle kind="star" colour="gold" size={26} rotate={-10} filled />
                  {cost.to !== cost.from
                    ? shortlist
                      ? `£${cost.from.toFixed(2)} – £${cost.to.toFixed(2)}`
                      : `from £${cost.from.toFixed(2)}`
                    : `£${cost.total.toFixed(2)}`}
                </span>
              </div>
            )}
            {/* A second, smaller total for the same look minus some pieces. */}
            {items.length > 0 && !look.hideTotal && !shortlist && look.alsoTotal && (() => {
              const kept = items.filter((p) => !look.alsoTotal!.leaveOut.includes(p.id));
              const { total: sum, to } = costOf({ productIds: kept.map((p) => p.id) });
              return (
                <div className="mt-3 rounded-[22px] border border-line bg-card px-7 py-4 flex items-center justify-between flex-wrap gap-3">
                  <span className="flex flex-col">
                    <span className="font-body font-bold text-[11px] tracking-widest uppercase text-terracotta">{look.alsoTotal!.label}</span>
                    <span className="text-sm text-ink-soft">{kept.length} piece{kept.length === 1 ? "" : "s"}</span>
                  </span>
                  <span className="font-display text-2xl font-semibold text-ink">{to > sum ? "from " : ""}£{sum.toFixed(2)}</span>
                </div>
              );
            })()}
            {/* The look as baskets, one per shop: what each shop's share comes
                to and, at a shop that pays, how far it is from free delivery.
                Only for a whole outfit from more than one shop, or one shop
                with a delivery threshold; a shortlist is one piece, not a basket. */}
            {(() => {
              if (shortlist || look.hideTotal || items.length < 2) return null;
              const byShop = [...shops].map((shop) => {
                const mine = items.filter((p) => p.retailer === shop);
                const sub = mine.reduce((s, p) => s + priceOf(p), 0);
                const sized = mine.some((p) => p.priceTo && p.priceTo > priceOf(p) && !(p.onSale && p.salePrice));
                return { shop, count: mine.length, sub, sized, free: freeDelivery[shop] };
              }).sort((a, b) => b.sub - a.sub);
              if (byShop.length < 2 && !byShop[0]?.free) return null;
              return (
                <div className="mt-4 rounded-[22px] border border-line bg-card px-5 py-4 sm:px-7">
                  <span className="font-body font-bold text-[11px] tracking-widest uppercase text-terracotta">
                    Shop by shop
                  </span>
                  <ul className="mt-2 divide-y divide-line">
                    {byShop.map((b) => (
                      <li key={b.shop} className="py-2.5 flex items-start justify-between gap-3">
                        <span className="text-[15px] text-ink min-w-0">
                          <span className="font-semibold">{b.shop}</span>
                          <span className="text-ink-faint"> &middot; {b.count} piece{b.count === 1 ? "" : "s"}</span>
                          {b.free && (
                            <span className="block text-sm text-ink-soft">
                              {b.sub >= b.free.over
                                ? `Free delivery (over £${b.free.over})`
                                : `£${(b.free.over - b.sub).toFixed(2)} more for free delivery (over £${b.free.over})`}
                              {b.free.note && ` · ${b.free.note}`}
                            </span>
                          )}
                        </span>
                        <span className="shrink-0 font-display text-lg font-semibold text-ink">
                          {b.sized ? "from " : ""}£{b.sub.toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {byShop.some((b) => b.free) && (
                    <p className="mt-2 text-xs text-ink-faint">
                      Free delivery amounts as shown on each shop&apos;s site on {deliveryCheckedAt}.
                    </p>
                  )}
                </div>
              );
            })()}
            {items.length > 0 && (
              <p className="font-hand text-[24px] leading-none text-terracotta -rotate-1 mt-4 flex items-center gap-2">
                <Doodle kind="heart" colour="terracotta" size={22} rotate={-8} filled />
                tap any piece to shop it
              </p>
            )}
          </section>
        );
      })}

      {edit.ourList && (
        <OurList
          title={edit.title}
          url={url}
          slug={edit.slug}
          offer={edit.offer}
          extras={edit.printExtras}
          ask={edit.printAsk}
          printNote={edit.printNote}
          forChild={edit.listForChild}
          pieces={listRows(edit, `list-${edit.slug}`)}
        />
      )}

      {!edit.ourList && !edit.boardsFirst && boardSection("lg:hidden pt-6")}

      <p className="px-5 sm:px-8 md:px-14 pt-4 text-xs text-ink-faint max-w-2xl leading-relaxed">
        Groups such as baby, toddler, girl and boy are a guide to who a look is styled for. Many
        pieces come in a wider range of sizes, so check the size guide on the shop&apos;s own page.{" "}
        Prices were correct when this edit was published and change often &mdash; always check on the
        retailer&apos;s site before buying. This is a styling site &mdash; on how something wears or
        sizes up, the shop&apos;s own reviews will tell you more than I can.{" "}
        <Link href="/how-we-choose" className="underline underline-offset-4 hover:text-terracotta">
          How the edits come together
        </Link>
        .
      </p>

      {edit.note && <EditNote note={edit.note} />}

      {related.length > 0 && (
        <section className="px-5 pt-12 pb-4 sm:px-8 md:px-14 flex flex-col gap-7">
          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
            <h2 className="font-body font-bold text-[11px] tracking-[0.22em] uppercase text-ink-soft">
              More edits
            </h2>
            <Link
              href="/edits"
              className="font-body font-bold text-[11px] tracking-[0.18em] uppercase text-ink-soft hover:text-terracotta transition-colors"
            >
              See all
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
            {related.map((r) => (
              <Link key={r.slug} href={`/edits/${r.slug}`} className="group flex flex-col gap-3">
                <div
                  className={`${popFor(r.slug)} rounded-[14px] p-2.5 sm:p-3 transition-transform duration-300 group-hover:-translate-y-1`}
                >
                  <div className="overflow-hidden rounded-[3px] shadow-[0_14px_34px_-22px_rgba(74,55,42,0.55)]">
                    {(r.cardImage ?? r.boardImage) ? (
                      <Image
                        src={(r.cardImage ?? r.boardImage) as string}
                        alt={`${r.title} mood board`}
                        width={1200}
                        height={1800}
                        sizes="(max-width: 1024px) 45vw, 23vw"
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
                {editMoney(r) && (
                  <span className="-mt-2 text-sm font-bold text-ink">{capitalise(editMoney(r)!)}</span>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {firstLook && (
        <StickyShopBar money={money} href={`#${lookId(firstLook)}`} count={pieces.length} />
      )}
      <Newsletter />
      <Footer />
    </div>
  );
}
