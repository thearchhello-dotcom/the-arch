import Link from "next/link";
import type { ListMaker } from "@/data/listMakers";
import { Doodle } from "@/components/Doodles";

/** The list makers on the home page, under the lead board. One section however many
 *  there are: each new list maker adds a button by itself, and the wording stops
 *  being about newborns once there is more than one. Pass only makers from
 *  `shownListMakers`, so nothing links to one that is still hidden. */
export default function ListMakerBand({ makers }: { makers: ListMaker[] }) {
  if (makers.length === 0) return null;
  const only = makers.length === 1 ? makers[0] : null;
  const newborn = only?.slug === "newborn";
  const asks = [...(newborn ? ["When you're due"] : []), "Your colours", "Your budget", "What you've already got", "Fewer shops or a mix"];
  return (
    <section className="bg-pop-leaf/60 text-ink px-5 py-12 sm:px-8 sm:py-14 md:px-14 md:py-16">
      <div className="mx-auto max-w-3xl flex flex-col items-center gap-5 text-center">
        <span className="font-body font-bold text-[11px] tracking-[0.22em] uppercase text-ink/70">
          {newborn ? "Expecting?" : "Your own shopping list"}
        </span>
        <h2 className="font-display font-semibold leading-[1.08] text-balance text-[clamp(30px,5.5vw,48px)]">
          {newborn ? "Make your own newborn list" : "Make your own list"}
          <Doodle kind="heart" colour="terracotta" size={26} rotate={12} filled className="inline-block align-[-2px] ml-3" />
        </h2>
        <p className="max-w-md leading-relaxed text-ink/80 text-balance">
          {newborn ? "Five" : "A few"} quick questions and I&apos;ll pick the pieces, link them and add it all up.
        </p>
        <ul className="flex flex-wrap justify-center gap-2">
          {asks.map((a) => (
            <li key={a} className="rounded-pill bg-cream px-4 py-1.5 text-[15px]">
              {a}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap justify-center gap-3">
          {makers.map((m) => (
            <Link
              key={m.slug}
              href={`/list-maker/${m.slug}`}
              className="font-display font-semibold text-base px-7 py-3.5 rounded-pill bg-ink text-cream transition-transform hover:-translate-y-0.5"
            >
              {m.button}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
