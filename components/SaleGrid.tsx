"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { SalePiece } from "@/lib/sale";
import { popFor } from "@/lib/pops";
import GarmentIcon from "./GarmentIcon";
import AffiliateLink from "./AffiliateLink";

/* Who it is for, and what it is: the same words as the shop page, so a parent
   who has used one knows the other. */
const WHO = ["All", "Baby", "Girls", "Boys", "Nursery"] as const;
const KINDS = [
  { label: "Everything", types: null },
  { label: "Clothes", types: ["top", "bottom", "foot", "head"] },
  { label: "Gifts & toys", types: ["gift", "toy"] },
  { label: "Nursery & prams", types: ["nursery"] },
] as const;
const SORTS = [
  { key: "save", label: "Biggest saving" },
  { key: "percent", label: "Most off" },
  { key: "price", label: "Lowest price" },
] as const;
type SortKey = (typeof SORTS)[number]["key"];

/* One sideways line per row of chips on phones, so the filters take three
   lines rather than ten; they wrap as normal on wider screens. */
const ROW = "relative -mx-5 px-5 flex gap-2 overflow-x-auto pb-1 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible [scrollbar-width:none]";

const money = (n: number) => `£${n.toFixed(2)}`;

function Chip({ label, active, onClick, dark = false }: { label: string; active: boolean; onClick: () => void; dark?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 font-body font-semibold text-sm px-4 py-2 rounded-pill transition-transform hover:-translate-y-0.5 ${
        active ? `${dark ? "bg-ink" : "bg-terracotta"} text-card` : "bg-card text-ink border border-line"
      }`}
    >
      {label}
    </button>
  );
}

export default function SaleGrid({ pieces, source }: { pieces: SalePiece[]; source: string }) {
  const [who, setWho] = useState<string>("All");
  const [kind, setKind] = useState<string>("Everything");
  const [shop, setShop] = useState<string>("All");
  const [sort, setSort] = useState<SortKey>("save");

  // Only the chips that lead somewhere: a shop or a kind with nothing reduced
  // never shows.
  const shops = useMemo(() => ["All", ...[...new Set(pieces.map((p) => p.retailer))].sort()], [pieces]);
  const whoChips = WHO.filter((w) => w === "All" || pieces.some((p) => p.category === w));
  const kindChips = KINDS.filter((k) => !k.types || pieces.some((p) => (k.types as readonly string[]).includes(p.type)));

  const shown = useMemo(() => {
    const list = pieces.filter((p) => {
      if (who !== "All" && p.category !== who) return false;
      const k = KINDS.find((x) => x.label === kind);
      if (k?.types && !(k.types as readonly string[]).includes(p.type)) return false;
      if (shop !== "All" && p.retailer !== shop) return false;
      return true;
    });
    const by: Record<SortKey, (a: SalePiece, b: SalePiece) => number> = {
      save: (a, b) => Number(b.pays) - Number(a.pays) || b.save - a.save,
      percent: (a, b) => Number(b.pays) - Number(a.pays) || b.percent - a.percent || b.save - a.save,
      price: (a, b) => a.now - b.now,
    };
    return [...list].sort(by[sort]);
  }, [pieces, who, kind, shop, sort]);

  return (
    <>
      <div className="flex flex-col gap-3 mb-7">
        <div className={ROW} role="group" aria-label="Who it is for">
          {whoChips.map((w) => (
            <Chip key={w} label={w} active={w === who} onClick={() => setWho(w)} />
          ))}
        </div>
        {kindChips.length > 2 && (
          <div className={ROW} role="group" aria-label="What it is">
            {kindChips.map((k) => (
              <Chip key={k.label} label={k.label} active={k.label === kind} onClick={() => setKind(k.label)} />
            ))}
          </div>
        )}
        {shops.length > 2 && (
          <div className={ROW} role="group" aria-label="Shop">
            {shops.map((s) => (
              <Chip key={s} label={s} active={s === shop} onClick={() => setShop(s)} dark />
            ))}
          </div>
        )}
        <div className="flex items-center justify-between gap-3 flex-wrap pt-2">
          <p className="text-sm text-ink-soft" aria-live="polite">
            {shown.length === pieces.length ? `${pieces.length} pieces reduced` : `${shown.length} of ${pieces.length} pieces`}
          </p>
          <label className="flex items-center gap-2 text-sm text-ink-soft">
            Sort by
            {/* 16px so iPhones do not zoom in when it is tapped. */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-pill bg-card border border-line px-4 py-2 text-[16px] text-ink font-semibold focus:outline-none focus:border-terracotta"
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {shown.map((p) => (
          <article key={p.id} className="bg-card rounded-2xl p-3 sm:p-4 flex flex-col gap-2.5 transition-transform hover:-translate-y-1 hover:shadow-lg">
            <div className={`relative w-full aspect-square rounded-xl overflow-hidden flex items-center justify-center ${p.image ? "bg-white" : popFor(p.id)}`}>
              {p.image ? (
                // The shop's own photograph from the shop's own server, as on
                // the rest of the site; only for shops that have approved The Arch.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image} alt={p.name} loading="lazy" referrerPolicy="no-referrer" className="w-full h-full object-contain" />
              ) : (
                <GarmentIcon type={p.type} color="#4A372A" size={44} />
              )}
              <span className="absolute top-2 left-2 font-display text-[13px] sm:text-sm font-semibold px-2.5 py-1 rounded-pill bg-[#e5532d] text-white shadow-sm">
                Save {money(p.save)}
              </span>
              {p.percent >= 1 && (
                <span className="absolute bottom-2 right-2 font-body text-[11px] font-bold tracking-wide px-2 py-0.5 rounded-pill bg-ink text-cream">
                  {p.percent}% off
                </span>
              )}
            </div>
            <span className="w-fit text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-pill bg-footer text-ink-soft">
              {p.retailer}
            </span>
            <h3 className="font-display text-[15px] sm:text-base font-semibold leading-snug text-ink flex-1">
              {p.brand && <span className="block text-xs font-body font-bold tracking-wide uppercase text-ink-faint">{p.brand}</span>}
              {p.name}
            </h3>
            <p className="flex items-baseline gap-2 flex-wrap">
              <span className="font-display text-xl font-semibold text-[#c2401f]">{money(p.now)}</span>
              <span className="text-sm text-ink-faint line-through">
                <span className="sr-only">was </span>
                {money(p.was)}
              </span>
            </p>
            {p.styledIn.length > 0 && (
              <p className="text-xs text-ink-soft leading-snug">
                Styled in{" "}
                {p.styledIn.slice(0, 2).map((e, i) => (
                  <span key={e.slug}>
                    {i > 0 && " and "}
                    <Link href={`/edits/${e.slug}`} className="font-semibold underline underline-offset-4 decoration-terracotta/50 hover:text-terracotta">
                      {e.title}
                    </Link>
                  </span>
                ))}
              </p>
            )}
            <AffiliateLink href={p.href} retailer={p.retailer} productId={p.id} source={source} className="mt-1 text-[13px] sm:text-sm" />
          </article>
        ))}
      </div>
      {shown.length === 0 && (
        <p className="text-ink-soft text-sm py-12 text-center">Nothing reduced in that combination right now.</p>
      )}
    </>
  );
}
