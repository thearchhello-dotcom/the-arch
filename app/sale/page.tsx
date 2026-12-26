import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import PatternBand from "@/components/PatternBand";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import PaletteArt from "@/components/PaletteArt";
import DisclosureNote from "@/components/DisclosureNote";
import SaleGrid from "@/components/SaleGrid";
import AffiliateLink from "@/components/AffiliateLink";
import { Doodle, DoodleUnderline } from "@/components/Doodles";
import { sale } from "@/data/sale";
import { SOURCE, checkedLabel, cheaperLooks, saleIsOpen, salePieces, type CheaperLook } from "@/lib/sale";
import { popFor } from "@/lib/pops";
import { JsonLd, collectionPage } from "@/lib/structuredData";

/**
 * /sale: The January Sale Edit.
 *
 * Fills itself from the products flagged onSale with a salePrice (see
 * data/sale.ts for the few things set by hand). Three parts, in the order a
 * parent ready to buy wants them: the headline numbers, whole looks that cost
 * less today (the exact old and new totals, which is what no other site
 * prints), then every reduced piece with filters.
 *
 * A 404 until sale.live is true, and again whenever nothing is reduced.
 */

const TITLE = `${sale.title}: ${sale.searchTitle}`;
const DESCRIPTION =
  "Baby and kids' pieces from The Arch's edits that are reduced in the January sales, with the exact saving on each piece and the new total for each whole look.";

export const metadata: Metadata = {
  title: { absolute: `${sale.searchTitle} | The Arch` },
  description: DESCRIPTION,
  alternates: { canonical: "/sale" },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const money = (n: number) => `£${n.toFixed(2)}`;

/** The same anchor the edit page gives each look ("Baby Girl" -> "baby-girl"). */
const lookId = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function LookCard({ look, badge }: { look: CheaperLook; badge?: string }) {
  return (
    <Link
      href={`/edits/${look.slug}#${lookId(look.look)}`}
      className="group bg-card rounded-[24px] overflow-hidden flex flex-col transition-transform hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5"
    >
      <div className={`aspect-[4/5] relative ${popFor(look.slug)}`}>
        {look.board ? (
          <Image
            src={look.board}
            alt={`${look.title} mood board`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-4"
          />
        ) : (
          <PaletteArt palette={look.palette} seed={look.slug} className="absolute inset-0 w-full h-full" />
        )}
        <span className="absolute top-4 left-4 font-display text-base font-semibold px-3.5 py-1.5 rounded-pill bg-[#e5532d] text-white shadow-md">
          Save {money(look.save)}
        </span>
        {badge && (
          <span className="absolute top-4 right-4 font-body text-[11px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-pill bg-ink text-cream">
            {badge}
          </span>
        )}
      </div>
      <div className="p-5 sm:p-6 flex flex-col gap-2 flex-1">
        <span className="text-[11px] font-bold tracking-widest uppercase text-terracotta">{look.look}</span>
        <h3 className="font-display text-xl font-semibold text-ink group-hover:text-terracotta transition-colors">{look.title}</h3>
        <div className="mt-auto pt-3 border-t border-line flex items-end justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-xs text-ink-faint">
              The whole look, {look.reduced} of {look.pieces} pieces reduced
            </span>
            <span className="flex items-baseline gap-2">
              <span className="font-display text-2xl font-semibold text-[#c2401f]">
                {look.from ? "from " : ""}
                {money(look.now)}
              </span>
              <span className="text-sm text-ink-faint line-through">
                <span className="sr-only">was </span>
                {money(look.was)}
              </span>
            </span>
          </div>
          <span className="text-sm font-semibold text-terracotta shrink-0" aria-hidden="true">
            See it &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function SalePage() {
  if (!saleIsOpen()) notFound();

  const pieces = salePieces();
  const looks = cheaperLooks();
  const featured = sale.featured
    .map((slug) => looks.find((l) => l.slug === slug))
    .filter((l): l is CheaperLook => Boolean(l));
  const otherLooks = looks.filter((l) => !sale.featured.includes(l.slug)).slice(0, 6);

  const biggest = Math.max(...pieces.map((p) => p.save));
  const cheapest = Math.min(...pieces.map((p) => p.now));
  const shops = new Set(pieces.map((p) => p.retailer)).size;
  const checked = checkedLabel();
  // Gemma's Silver Cross board, with its pieces linked beside it. Shows only
  // while Silver Cross pieces are reduced; the board's prices must match them.
  const silverCross = pieces.filter((p) => p.retailer === "Silver Cross").sort((a, b) => b.save - a.save);

  return (
    <>
      <JsonLd
        data={collectionPage({
          path: "/sale",
          name: TITLE,
          description: DESCRIPTION,
          // Names and addresses only, as on the other hubs: The Arch is not the
          // seller, so no prices or Offers in the markup.
          entries: [...featured, ...otherLooks].map((l) => ({ path: `/edits/${l.slug}`, name: `${l.title}: ${l.look}` })),
        })}
      />
      <Header />
      <PatternBand className="h-[300px]" />

      {/* The headline: what it is, then the three numbers that matter. */}
      <section className="over-pattern px-5 pt-12 pb-6 sm:px-8 sm:pt-20 md:px-14 flex flex-col gap-5 max-w-3xl">
        <span className="font-body font-bold text-xs tracking-widest uppercase text-terracotta flex items-center gap-2">
          Sale
          <Doodle kind="star" colour="gold" size={18} rotate={12} filled />
        </span>
        <h1 className="font-display text-[34px] sm:text-5xl md:text-[56px] font-semibold leading-[1.02] text-ink text-balance">
          {sale.title}
        </h1>
        <DoodleUnderline colour="terracotta" width={190} className="-mt-3" />
        <p className="text-lg leading-relaxed text-ink-soft max-w-2xl">{sale.intro}</p>
      </section>

      <section className="px-5 pb-6 sm:px-8 md:px-14">
        <dl className="grid grid-cols-3 gap-2.5 sm:gap-4 max-w-3xl">
          {[
            { k: "Pieces reduced", v: String(pieces.length), sub: `from ${shops} shop${shops === 1 ? "" : "s"}` },
            { k: "Biggest saving", v: money(biggest), sub: "on one piece" },
            { k: "Prices from", v: money(cheapest), sub: "in the sale" },
          ].map((s) => (
            <div key={s.k} className="bg-ink text-card rounded-[20px] px-3.5 py-4 sm:px-6 sm:py-5 flex flex-col gap-0.5">
              <dt className="order-2 font-body font-bold text-[10px] sm:text-[11px] tracking-widest uppercase opacity-70">{s.k}</dt>
              <dd className="order-1 font-display text-2xl sm:text-4xl font-semibold leading-none">{s.v}</dd>
              <dd className="order-3 text-xs opacity-70 hidden sm:block">{s.sub}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-ink-soft flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-[#e5532d] shrink-0" aria-hidden="true" />
          <span>
            Prices correct as of <strong className="text-ink font-semibold">{checked}</strong>. Sale prices change quickly.
          </span>
        </p>
      </section>

      <section className="px-5 pt-2 pb-10 sm:px-8 md:px-14">
        <DisclosureNote className="max-w-3xl" noun="page" />
      </section>

      {silverCross.length > 0 && (
        <section id="silver-cross" className="scroll-mt-24 px-5 pb-14 sm:px-8 md:px-14">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink mb-1.5">The Silver Cross sale</h2>
          <p className="text-ink-soft mb-6">I used the Pop myself. Here&apos;s what&apos;s reduced, every piece linked.</p>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,420px)_1fr] items-start max-w-6xl">
            <Image
              src="/sale/silver-cross-sale-board.png"
              alt="Silver Cross sale board: Reef 2 Ultimate Baby Bundle £1,295 (was £1,995), Nia with carrycot £470, Clic 2 bundle £295, Slumber travel cot £135, Haven bouncer £99, Buffet highchair £99, plus Lunar crib £135 and Pop 2 £145"
              width={1200}
              height={1800}
              sizes="(max-width: 1024px) 100vw, 420px"
              className="w-full max-w-[420px] h-auto rounded-[24px]"
            />
            <ul className="flex flex-col gap-3">
              {silverCross.map((p) => (
                <li key={p.id} className="bg-card rounded-[20px] p-3 sm:p-4 flex items-start sm:items-center gap-3 sm:gap-4 flex-wrap sm:flex-nowrap">
                  {p.image && (
                    <span className="w-20 h-20 shrink-0 rounded-[14px] overflow-hidden bg-white flex items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.image} alt="" loading="lazy" referrerPolicy="no-referrer" className="w-full h-full object-contain" />
                    </span>
                  )}
                  <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                    <span className="font-display text-base sm:text-lg font-semibold text-ink leading-tight">{p.name}</span>
                    <span className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-display text-lg font-semibold text-[#c2401f]">{money(p.now)}</span>
                      <span className="text-sm text-ink-faint line-through">
                        <span className="sr-only">was </span>
                        {money(p.was)}
                      </span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-pill bg-[#e5532d] text-white">Save {money(p.save)}</span>
                    </span>
                  </div>
                  <AffiliateLink href={p.href} retailer={p.retailer} productId={p.id} source={SOURCE} className="w-full sm:w-auto shrink-0 justify-center text-[13px] sm:text-sm" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {featured.length > 0 && (
        <section className="px-5 pb-14 sm:px-8 md:px-14">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink mb-1.5">My sale looks</h2>
          <p className="text-ink-soft mb-6">Styled from what is reduced right now.</p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl">
            {featured.map((l) => (
              <LookCard key={l.slug} look={l} badge="New" />
            ))}
          </div>
        </section>
      )}

      {otherLooks.length > 0 && (
        <section className="px-5 pb-14 sm:px-8 md:px-14">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink mb-1.5">Whole looks, now for less</h2>
          <p className="text-ink-soft mb-6">The full outfit, old total and new total.<span className="sm:hidden"> Swipe for more.</span></p>
          {/* A sideways row on phones, so six tall boards do not push the
              pieces a long way down; a grid from tablet width up. */}
          <div className="relative -mx-5 px-5 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 sm:mx-0 sm:px-0 sm:grid sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 sm:overflow-visible max-w-6xl [&>*]:w-[78vw] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-auto">
            {otherLooks.map((l) => (
              <LookCard key={l.slug} look={l} />
            ))}
          </div>
        </section>
      )}

      <section id="pieces" className="scroll-mt-24 px-5 pb-16 sm:px-8 sm:pb-20 md:px-14">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink mb-5">Every reduced piece</h2>
        <SaleGrid pieces={pieces} source={SOURCE} />
        <p className="text-xs text-ink-faint mt-10 max-w-2xl leading-relaxed">
          Each saving is the shop&apos;s usual price against its sale price on {checked}, at the
          smallest size where the price changes with size. Pictures show for shops that have
          approved The Arch on their affiliate programme; every other piece shows an icon.
        </p>
      </section>

      <Newsletter />
      <Footer />
    </>
  );
}
