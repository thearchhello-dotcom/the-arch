import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DisclosureNote from "@/components/DisclosureNote";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ListMaker from "@/components/ListMaker";
import PatternBand from "@/components/PatternBand";
import { edits } from "@/data/edits";
import { shownListMakers } from "@/data/listMakers";
import { isTracked } from "@/lib/affiliate";
import { listRows } from "@/lib/listRows";
import { site } from "@/lib/site";
import type { Retailer } from "@/lib/types";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => {
  const maker = shownListMakers.find((m) => m.slug === slug);
  // `edits`, not the published ones, so a draft can be tried before its edit is live.
  const edit = edits.find((e) => e.slug === maker?.edit);
  return maker && edit ? { maker, edit } : null;
};

export function generateStaticParams() {
  return shownListMakers.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = find((await params).slug);
  if (!found) return {};
  const { maker, edit } = found;
  const image = edit.shareImage ?? edit.boardImage;
  const share = { title: maker.searchTitle, description: maker.description, ...(image ? { images: [image] } : {}) };
  return {
    title: maker.searchTitle,
    description: maker.description,
    openGraph: { ...share, type: "website", url: `/list-maker/${maker.slug}`, siteName: site.name, locale: "en_GB" },
    twitter: { ...share, card: "summary_large_image" },
    alternates: { canonical: `/list-maker/${maker.slug}` },
    ...(maker.draft ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function ListMakerPage({ params }: Props) {
  const found = find((await params).slug);
  if (!found) notFound();
  const { maker, edit } = found;
  const pieces = listRows(edit, `list-${maker.slug}-maker`);
  const shops = [...new Set(pieces.flatMap((p) => [p, ...(p.others ?? [])].map((o) => o.retailer)))];

  return (
    <div className="relative">
      <Header />
      <PatternBand className="h-[240px]" />
      <section className="over-pattern flex max-w-2xl flex-col gap-3 px-5 pt-8 pb-2 sm:px-8 sm:pt-14 md:px-14">
        <h1 className="font-display text-[30px] font-semibold leading-tight text-ink sm:text-4xl">{maker.heading}</h1>
        <p className="leading-relaxed text-ink-soft">{maker.intro}</p>
        {maker.howItWorks && <p className="text-sm leading-relaxed text-ink-soft">{maker.howItWorks}</p>}
        <DisclosureNote compact />
      </section>
      <ListMaker
        maker={maker}
        pieces={pieces}
        pays={shops.filter((s) => isTracked(s as Retailer))}
        url={`${site.domain}/list-maker/${maker.slug}`}
        offer={edit.offer}
        extras={edit.printExtras}
      />
      <div className="flex max-w-2xl flex-col gap-2 px-5 pb-12 text-sm leading-relaxed text-ink-soft sm:px-8 md:px-14">
        {edit.offer && <p>{edit.offer}</p>}
        {edit.note && <p>{edit.note}</p>}
        <p>Prices change often, so check on the shop&apos;s own page before you buy.</p>
      </div>
      <Footer />
    </div>
  );
}
