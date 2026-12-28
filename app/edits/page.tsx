import type { Metadata } from "next";
import { Doodle, DoodleUnderline } from "@/components/Doodles";
import { normalise, parseAgeRange } from "@/lib/editSearch";
import Header from "@/components/Header";
import PatternBand from "@/components/PatternBand";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import EditFilters, { type EditSummary } from "@/components/EditFilters";
import { publishedEdits } from "@/data/edits";
import { getProduct } from "@/data/products";
import type { Edit } from "@/lib/types";
import { editTotals } from "@/lib/social";
import { JsonLd, collectionPage } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "The edits",
  description:
    "Every edit — children's clothes from H&M, M&S and Next, styled together and priced up in full. Browse by what a whole look costs.",
};

/** Totals per look, so the cards and the price filter both work from the same
 *  numbers rather than each computing their own. */
function summarise(edit: Edit): EditSummary {
  // An outfit's figure is its total; a shortlist's is its cheapest option.
  // Both answer "what's the least this costs me", which is what the bands ask.
  const totals = editTotals(edit);
  // Extras are not in the price on the card, so they are not in the count.
  const main = edit.looks.filter((l) => !(edit.wholeTotal && l.optional));

  return {
    slug: edit.slug,
    title: edit.title,
    section: edit.section ?? "outfits",
    // Everything a parent might type that this edit contains, worked out here
    // on the server so the page only carries one short string per edit.
    searchText: normalise(
      [
        edit.title,
        edit.searchTitle,
        edit.description,
        edit.season,
        edit.section ?? "outfits",
        ...edit.looks.flatMap((l) => [l.label, l.ages, l.noun]),
        ...edit.looks
          .flatMap((l) => l.productIds.map(getProduct))
          .flatMap((p) => (p ? [p.name, p.retailer, p.category, p.type] : [])),
      ]
        .filter(Boolean)
        .join(" ")
    ),
    ages: edit.looks
      .map((l) => (l.ages ? parseAgeRange(l.ages) : null))
      .filter((r): r is [number, number] => r !== null),
    priced: edit.looks
      .flatMap((l) => l.productIds.map(getProduct))
      .flatMap((p) =>
        p
          ? [
              {
                words: normalise(`${p.name} ${p.retailer} ${p.category} ${p.type}`).split(" "),
                price: p.onSale && p.salePrice ? p.salePrice : p.price,
              },
            ]
          : []
      ),
    season: edit.season,
    description: edit.description,
    palette: edit.palette,
    boardImage: edit.cardImage ?? edit.boardImage,
    draft: edit.draft,
    plannedFor: edit.plannedFor,
    low: totals.length ? Math.min(...totals) : 0,
    high: totals.length ? Math.max(...totals) : 0,
    looks: main.length,
    pieces: main.reduce((n, l) => n + l.productIds.length, 0),
  };
}

export default function EditsIndexPage() {
  const summaries = publishedEdits.map(summarise);

  return (
    <>
      <JsonLd
        data={collectionPage({
          path: "/edits",
          name: "The edits",
          description: metadata.description as string,
          entries: publishedEdits.map((e) => ({ path: `/edits/${e.slug}`, name: e.searchTitle ?? e.title })),
        })}
      />
      <Header />
      <PatternBand className="h-[340px]" />

      <section className="over-pattern px-5 pt-12 pb-8 sm:px-8 sm:pt-20 sm:pb-10 md:px-14 flex flex-col gap-5 max-w-2xl">
        <span className="font-body font-bold text-xs tracking-widest uppercase text-terracotta">
          The edits
          <Doodle kind="star" colour="gold" size={18} rotate={12} filled className="inline-block align-[-3px] ml-2" />
        </span>
        <h1 className="font-display text-[30px] sm:text-4xl md:text-[44px] font-semibold leading-tight text-ink">
          Every look, priced up in full.
        </h1>
        <DoodleUnderline colour="gold" width={170} className="-mt-3" />
        <p className="text-lg leading-relaxed text-ink-soft">
          Each edit is a finished thing &mdash; not a list of ideas &mdash; built from shops you
          already buy from, with the total at the bottom so there are no surprises. Search for a
          piece, an occasion or an age, or filter by what a whole look costs.
        </p>
      </section>

      <section className="px-5 pb-8 sm:px-8 md:px-14">
        {summaries.length === 0 ? (
          <div className="max-w-xl rounded-[28px] border-2 border-dashed border-taupe/60 px-10 py-16 text-center">
            <p className="font-display text-lg font-semibold text-ink mb-2">
              The first edit is on its way.
            </p>
            <p className="text-sm text-ink-soft">Check back soon.</p>
          </div>
        ) : (
          <EditFilters edits={summaries} />
        )}
      </section>

      <Newsletter />
      <Footer />
    </>
  );
}
