import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import PatternBand from "@/components/PatternBand";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import PaletteArt from "@/components/PaletteArt";
import { Doodle, DoodleUnderline } from "@/components/Doodles";
import { getEdit } from "@/data/edits";
import { getPost, postProductIds } from "@/data/journal";
import { costOf, getProduct, priceOf } from "@/data/products";
import { popFor } from "@/lib/pops";
import { JsonLd, collectionPage } from "@/lib/structuredData";

/**
 * /gifts: every Christmas gift guide in one place, for a parent in a hurry.
 *
 * The cards are written out here, in the order Gemma chose, rather than picked
 * by rule: an edit's name and board come from the edit itself, and the price
 * band is either her own wording (a ceiling every piece genuinely sits under,
 * checked against the prices on 15 Dec 2026) or worked out from the prices.
 * Anything that is not published yet is left out rather than shown broken.
 */

const SEARCH_TITLE = "Last-minute Christmas gifts for babies and toddlers | The Arch";
const DESCRIPTION =
  "Last-minute Christmas gifts for babies and toddlers: stocking fillers, presents under £40, first Christmas ideas, keepsakes and one big present, every piece linked and priced up.";

export const metadata: Metadata = {
  // The exact title Gemma chose, so the site's own " — The Arch" suffix is not added twice.
  title: { absolute: SEARCH_TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/gifts" },
  openGraph: { title: SEARCH_TITLE, description: DESCRIPTION, type: "website" },
};

const money = (n: number) => `£${n.toFixed(2)}`;

type GiftCard = {
  href: string;
  title: string;
  kind: string;
  band: string;
  image: string | null;
  /** "board": a 2:3 mood board fills the card. "photo": a product photo sits on a coloured pad. */
  imageStyle: "board" | "photo";
  seed: string;
  palette?: string[];
};

function editCard(slug: string, band: (low: number) => string): GiftCard | null {
  const edit = getEdit(slug);
  if (!edit || edit.draft) return null;
  const lows = edit.looks.map((l) => costOf(l).from).filter((n) => n > 0);
  const low = lows.length ? Math.min(...lows) : 0;
  return {
    href: `/edits/${edit.slug}`,
    title: edit.title,
    kind: "Edit",
    band: band(low),
    image: edit.boardImage ?? null,
    imageStyle: "board",
    seed: edit.slug,
    palette: edit.palette,
  };
}

function keepsakeCard(): GiftCard | null {
  const post = getPost("christmas-gifts-for-little-ones");
  if (!post || post.draft) return null;
  const prices = postProductIds(post)
    .map((id) => getProduct(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => priceOf(p));
  const band = prices.length ? `${money(Math.min(...prices))} – ${money(Math.max(...prices))}` : "";
  return {
    href: `/journal/${post.slug}`,
    title: "Keepsake gifts to treasure",
    kind: "Gift guide",
    band,
    image: "/journal/keepsake-box.jpg",
    imageStyle: "photo",
    seed: post.slug,
  };
}

export default function GiftsPage() {
  // The order is Gemma's: smallest budget first, the one big present last.
  const cards = [
    editCard("stocking-fillers-26", () => "Under £15"),
    editCard("little-christmas-presents-26", () => "Under £40"),
    // Three boards sorted by budget, so no single "under" figure is true of all of it.
    editCard("babys-first-christmas-26", (low) => `From ${money(low)}, sorted by budget`),
    keepsakeCard(),
    editCard("big-christmas-presents-26", () => "Under £150"),
  ].filter((c): c is GiftCard => Boolean(c));

  return (
    <>
      <JsonLd
        data={collectionPage({
          path: "/gifts",
          name: "Last-minute Christmas gifts for babies and toddlers",
          description: DESCRIPTION,
          entries: cards.map((c) => ({ path: c.href, name: c.title })),
        })}
      />
      <Header />
      <PatternBand className="h-[300px]" />

      <section className="over-pattern px-5 pt-12 pb-8 sm:px-8 sm:pt-20 sm:pb-10 md:px-14 flex flex-col gap-5 max-w-2xl">
        <span className="font-body font-bold text-xs tracking-widest uppercase text-terracotta flex items-center gap-2">
          Gifts
          <Doodle kind="star" colour="gold" size={18} rotate={12} filled />
        </span>
        <h1 className="font-display text-[30px] sm:text-4xl md:text-[44px] font-semibold leading-tight text-ink">
          Last-minute Christmas Gifts
        </h1>
        <DoodleUnderline colour="gold" width={170} className="-mt-3" />
        <p className="text-lg leading-relaxed text-ink-soft">
          Still got little ones to buy for? Every gift guide in one place.
        </p>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20 md:px-14">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group bg-card rounded-[24px] overflow-hidden flex flex-col transition-transform hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5"
            >
              <div className={`aspect-[2/3] relative ${popFor(card.seed)} ${card.imageStyle === "photo" ? "flex items-center justify-center" : ""}`}>
                {card.image && card.imageStyle === "board" ? (
                  <Image
                    src={card.image}
                    alt={`${card.title} mood board`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                ) : card.image ? (
                  <div className="relative w-[86%] aspect-square rounded-2xl overflow-hidden bg-white border-[5px] border-white shadow-[0_14px_30px_-18px_rgba(74,55,42,0.55)]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 86vw, (max-width: 1024px) 43vw, 29vw"
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <PaletteArt palette={card.palette ?? []} seed={card.seed} className="absolute inset-0 w-full h-full" />
                )}
              </div>

              <div className="p-6 flex flex-col gap-2.5 flex-1">
                <span className="text-[11px] font-bold tracking-widest uppercase text-terracotta">{card.kind}</span>
                <h2 className="font-display text-xl font-semibold text-ink group-hover:text-terracotta transition-colors">
                  {card.title}
                </h2>
                <div className="flex items-baseline justify-between gap-3 pt-2 border-t border-line mt-auto">
                  <span className="text-sm font-bold text-ink">{card.band}</span>
                  <span className="text-sm font-semibold text-terracotta" aria-hidden="true">
                    See it &rarr;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Newsletter />
      <Footer />
    </>
  );
}
