import Link from "next/link";
import type { ListMaker } from "@/data/listMakers";

/** The way to a list maker, from its edit, /checklists and /links. Pass only makers
 *  from `shownListMakers`, so nothing links to one that is still hidden. */
export default function ListMakerLink({ maker, className = "" }: { maker: ListMaker; className?: string }) {
  return (
    <Link
      href={`/list-maker/${maker.slug}`}
      className={`flex items-center justify-between gap-4 rounded-2xl bg-pop-leaf/60 px-5 py-4 text-ink [text-shadow:none] transition-colors hover:bg-pop-leaf ${className}`}
    >
      <span className="flex flex-col">
        <span className="font-display text-xl font-semibold leading-tight">{maker.button}</span>
        <span className="text-[15px]">Five quick questions, all added up</span>
      </span>
      <span aria-hidden="true" className="text-2xl">&rarr;</span>
    </Link>
  );
}
