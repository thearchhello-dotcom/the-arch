import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import PatternBand from "@/components/PatternBand";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import PaletteArt from "@/components/PaletteArt";
import { Doodle, DoodleUnderline } from "@/components/Doodles";
import { publishedEdits } from "@/data/edits";
import { costOf, getProduct } from "@/data/products";
import { codeLineForPieces } from "@/lib/discounts";
import { getHub, hubs } from "@/lib/hubs";
import { popFor } from "@/lib/pops";
import { capitalise, editMoney } from "@/lib/social";
import type { Edit } from "@/lib/types";
import { JsonLd, collectionPage } from "@/lib/structuredData";

/**
 * A category page (/nursery, /baby, /toddler, /christmas, /halloween, /checklists): every
 * published edit on that subject, newest first. The pages and their wording
 * live in lib/hubs.ts.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return hubs.map((h) => ({ hub: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ hub: string }> }): Promise<Metadata> {
  const { hub: slug } = await params;
  const hub = getHub(slug);
  if (!hub) return {};
  return {
    title: hub.searchTitle,
    description: hub.description,
    alternates: { canonical: `/${hub.slug}` },
    openGraph: { title: hub.searchTitle, description: hub.description, type: "website", url: `/${hub.slug}` },
  };
}

/** "£266.59 for the lot": every section of a checklist added together. */
function listMoney(edit: Edit): string {
  const costs = edit.looks.map(costOf);
  const from = costs.reduce((n, c) => n + c.from, 0);
  const to = costs.reduce((n, c) => n + c.to, 0);
  return `${to > from ? "from " : ""}£${from.toFixed(2)} for the lot`;
}

export default async function HubPage({ params }: { params: Promise<{ hub: string }> }) {
  const { hub: slug } = await params;
  const hub = getHub(slug);
  if (!hub) notFound();

  const edits = publishedEdits.filter((e) => !e.draft && hub.editSlugs.includes(e.slug));

  // The Mabel & Fox code, said once with its terms, when any piece on the page
  // qualifies for it.
  const codeLine = codeLineForPieces(edits.flatMap((e) => e.looks.flatMap((l) => l.productIds.map(getProduct))));

  return (
    <>
      <JsonLd
        data={collectionPage({
          path: `/${hub.slug}`,
          name: hub.searchTitle,
          description: hub.description,
          entries: edits.map((e) => ({ path: `/edits/${e.slug}`, name: e.title })),
        })}
      />
      <Header />
      <PatternBand className="h-[300px]" />

      <section className="over-pattern px-5 pt-12 pb-8 sm:px-8 sm:pt-20 sm:pb-10 md:px-14 flex flex-col gap-5 max-w-2xl">
        <span className="font-body font-bold text-xs tracking-widest uppercase text-terracotta flex items-center gap-2">
          {edits.length} {hub.noun ?? "edit"}{edits.length === 1 ? "" : "s"}
          <Doodle kind="star" colour="gold" size={18} rotate={12} filled />
        </span>
        <h1 className="font-display text-[30px] sm:text-4xl md:text-[44px] font-semibold leading-tight text-ink">
          {hub.name}
        </h1>
        <DoodleUnderline colour="gold" width={170} className="-mt-3" />
        <p className="text-lg leading-relaxed text-ink-soft">{hub.intro}</p>
        {codeLine && <p className="text-sm font-semibold text-ink">{codeLine}</p>}
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20 md:px-14">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl">
          {edits.map((edit, i) => {
            // A checklist is bought as a whole, so its card gives the total for
            // everything on it, not the cheapest section, and shows the list
            // board itself.
            const money = hub.wholeListTotal ? listMoney(edit) : editMoney(edit);
            const image = hub.wholeListTotal ? edit.boardImage : (edit.cardImage ?? edit.boardImage);
            return (
              <Link
                key={edit.slug}
                href={`/edits/${edit.slug}`}
                className="group bg-card rounded-[24px] overflow-hidden flex flex-col transition-transform hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5"
              >
                <div className={`aspect-[2/3] relative ${popFor(edit.slug)}`}>
                  {image ? (
                    <Image
                      src={image}
                      alt={`${edit.title} mood board`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                      {...(i === 0 ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
                    />
                  ) : (
                    <PaletteArt palette={edit.palette} seed={edit.slug} className="absolute inset-0 w-full h-full" />
                  )}
                </div>
                <div className="p-6 flex flex-col gap-2.5 flex-1">
                  <h2 className="font-display text-xl font-semibold text-ink group-hover:text-terracotta transition-colors">
                    {edit.title}
                  </h2>
                  {edit.searchTitle && <p className="text-sm text-ink-soft">{edit.searchTitle}</p>}
                  <div className="flex items-baseline justify-between gap-3 pt-2 border-t border-line mt-auto">
                    <span className="text-sm font-bold text-ink">{money ? capitalise(money) : ""}</span>
                    <span className="text-sm font-semibold text-terracotta" aria-hidden="true">
                      See it &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* The other category pages, so each one links to the rest. */}
        <nav aria-label="More categories" className="mt-12 flex flex-wrap gap-3 max-w-6xl">
          {hubs
            .filter((h) => h.slug !== hub.slug)
            .map((h) => (
              <Link
                key={h.slug}
                href={`/${h.slug}`}
                className="font-display text-sm font-semibold px-4 py-2 rounded-pill bg-footer text-ink hover:text-terracotta transition-colors"
              >
                {h.name}
              </Link>
            ))}
          <Link
            href="/edits"
            className="font-display text-sm font-semibold px-4 py-2 rounded-pill bg-footer text-ink hover:text-terracotta transition-colors"
          >
            All edits
          </Link>
        </nav>
      </section>

      <Newsletter />
      <Footer />
    </>
  );
}
