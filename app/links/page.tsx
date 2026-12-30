import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import Footer from "@/components/Footer";
import ListMakerLink from "@/components/ListMakerLink";
import Newsletter from "@/components/Newsletter";
import PaletteArt from "@/components/PaletteArt";
import { pinnedEdit, publishedEdits } from "@/data/edits";
import { shownListMakers } from "@/data/listMakers";
import { editMoney } from "@/lib/social";
import { saleIsOpen, salePieces } from "@/lib/sale";

/**
 * /links: the page every social bio points at.
 *
 * A caption saying "link in bio" used to land people on the home page, where
 * they had to hunt for the edit they had just seen. This page puts the newest
 * edits first, each with its total, one tap from the shop links. It is on the
 * site rather than Linktree so the visit, the sign-up and the click to the
 * shop all count here.
 *
 * Studio has the bio link for each profile, tagged so Analytics and Awin show
 * which profile sent the visit. Kept out of search: it is a list of other
 * pages, and /edits is the one that should rank.
 */
export const metadata: Metadata = {
  title: "Shop the latest edits",
  description: "The newest edits from The Arch, every piece linked and the whole look priced up in full.",
  robots: { index: false, follow: true },
};

/** Enough to cover a few weeks of posts without a long scroll on a phone. */
const SHOW = 8;

export default function LinksPage() {
  // A pinned top pick goes first, ahead of the sale and the newest edits.
  const latest = [
    ...(pinnedEdit ? [pinnedEdit] : []),
    ...publishedEdits.filter((e) => e.slug !== pinnedEdit?.slug),
  ].slice(0, SHOW);
  // While the sale is on, it sits at the top (just under a pinned top pick).
  const sale = saleIsOpen() ? salePieces() : [];

  const saleBanner = sale.length > 0 && (
            <Link
              href="/sale"
              className="flex items-center justify-between gap-4 rounded-2xl bg-[#e5532d] text-white px-5 py-4 shadow-sm hover:bg-ink transition-colors"
            >
              <span className="flex flex-col">
                <span className="font-display text-xl font-semibold leading-tight">The January Sale Edit</span>
                <span className="text-sm opacity-90">
                  {sale.length} pieces reduced, save up to £{Math.max(...sale.map((p) => p.save)).toFixed(2)}
                </span>
              </span>
              <span aria-hidden="true" className="text-2xl">&rarr;</span>
            </Link>
  );

  return (
    <>
      <main className="px-5 pt-10 pb-14 sm:pt-14 flex flex-col items-center">
        <div className="w-full max-w-md flex flex-col gap-6">
          <div className="flex flex-col items-center gap-3 text-center">
            <Link href="/" aria-label="The Arch home">
              <Image src="/logo-the-arch-horizontal-dot.png" alt="The Arch" width={160} height={45} priority />
            </Link>
            <p className="text-[15px] leading-relaxed text-ink-soft text-balance">
              Every piece linked, every look priced up in full. Tap an edit to shop it.
            </p>
          </div>

          {shownListMakers.map((m) => <ListMakerLink key={m.slug} maker={m} />)}

          {!pinnedEdit && saleBanner}

          <ul className="flex flex-col gap-3.5">
            {latest.map((edit, i) => {
              const money = editMoney(edit);
              const picture = edit.cardImage ?? edit.boardImage;
              return (
                <Fragment key={edit.slug}>
                {i === 1 && pinnedEdit && saleBanner && <li>{saleBanner}</li>}
                <li>
                  <Link
                    href={`/edits/${edit.slug}`}
                    className="group flex items-center gap-4 bg-card rounded-2xl border border-line p-3 pr-4 hover:border-terracotta transition-colors"
                  >
                    <div className="w-[72px] shrink-0 overflow-hidden rounded-lg bg-cream">
                      {picture ? (
                        <Image
                          src={picture}
                          alt=""
                          width={144}
                          height={216}
                          sizes="72px"
                          priority={i < 3}
                          className="w-full h-auto"
                        />
                      ) : (
                        <PaletteArt palette={edit.palette} seed={edit.slug} cream="#FBF6EA" className="w-full h-auto aspect-[2/3]" />
                      )}
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                      {(i === 0 || (pinnedEdit && i === 1)) && (
                        <span className="font-body font-bold text-[10px] tracking-[0.2em] uppercase text-terracotta">
                          {pinnedEdit && i === 0 ? "My top pick this week" : "Newest"}
                        </span>
                      )}
                      <span className="font-display text-[17px] leading-tight font-semibold text-ink group-hover:text-terracotta transition-colors text-balance">
                        {edit.title}
                      </span>
                      {money && (
                        <span className="font-display text-[15px] font-semibold text-[#e5532d]">{money}</span>
                      )}
                    </div>
                    <span aria-hidden="true" className="ml-auto text-ink-faint group-hover:text-terracotta">
                      &rarr;
                    </span>
                  </Link>
                </li>
                </Fragment>
              );
            })}
          </ul>

          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/edits"
              className="font-display text-sm font-semibold text-center px-4 py-3 rounded-pill bg-ink text-card hover:bg-terracotta transition-colors"
            >
              All edits
            </Link>
            <Link
              href="/shop"
              className="font-display text-sm font-semibold text-center px-4 py-3 rounded-pill bg-card text-ink border border-line hover:border-terracotta hover:text-terracotta transition-colors"
            >
              Shop by piece
            </Link>
          </div>
        </div>
      </main>

      <Newsletter />
      <Footer />
    </>
  );
}

export const dynamic = "force-static";
