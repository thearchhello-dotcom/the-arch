import type { Metadata } from "next";
import { Doodle, DoodleUnderline } from "@/components/Doodles";
import Header from "@/components/Header";
import PatternBand from "@/components/PatternBand";
import Footer from "@/components/Footer";
import ShopFilters from "@/components/ShopFilters";
import DisclosureNote from "@/components/DisclosureNote";
import type { Category } from "@/lib/types";
import { journalForShop } from "@/data/journal";
import { JsonLd, collectionPage } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "Shop the catalogue",
  description:
    "Every piece featured in an edit, filterable by who it's for, what it is and which shop it's from.",
};

const VALID_CATEGORIES: Category[] = ["Baby", "Girls", "Boys", "Nursery"];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; journal?: string }>;
}) {
  const resolvedParams = await searchParams;
  const requested = resolvedParams.category as Category | undefined;
  const initialCategory = requested && VALID_CATEGORIES.includes(requested) ? requested : "All";
  // /shop?journal=<post slug>, from "See these pieces in the shop" on a post.
  const journal = journalForShop();
  const initialJournal = journal.some((j) => j.slug === resolvedParams.journal) ? resolvedParams.journal : undefined;

  return (
    <>
      {/* No item list here: the shop is several hundred pieces, each already
          listed on the edit it belongs to. */}
      <JsonLd data={collectionPage({ path: "/shop", name: "Shop the catalogue", description: metadata.description as string })} />
      <Header />
      <PatternBand className="h-[300px]" />
      <section className="over-pattern px-5 pt-10 pb-2 sm:px-8 sm:pt-14 md:px-14 flex flex-col gap-3">
        <h1 className="font-display text-[30px] sm:text-4xl font-semibold text-ink">Shop the catalogue</h1>
        <DoodleUnderline colour="terracotta" width={170} className="-mt-1" />
        <p className="text-ink-soft">
          Every piece, from the shops you already trust &mdash; search by name or price, or filter by who it&apos;s for, what it is and where it&apos;s from.
        </p>
      </section>
      <section className="px-5 pt-6 pb-8 sm:px-8 md:px-14">
        <DisclosureNote className="max-w-2xl" />
      </section>
      <section className="px-5 pb-16 sm:px-8 sm:pb-24 md:px-14">
        <ShopFilters initialCategory={initialCategory} journal={journal} initialJournal={initialJournal} />
        <p className="text-xs text-ink-faint mt-10">
          Pictures show for shops that have approved The Arch on their affiliate programme; every
          other piece shows an icon. Prices are correct at the time of writing and change often.
        </p>
      </section>
      <Footer />
    </>
  );
}
