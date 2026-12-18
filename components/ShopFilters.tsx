"use client";

import { useEffect, useMemo, useState } from "react";
import { products } from "@/data/products";
import { normalise, parseQuery, pieceMatches } from "@/lib/editSearch";
import { picturedFirst } from "@/lib/affiliate";
import { site } from "@/lib/site";
import type { Category, Retailer } from "@/lib/types";
import ProductCard from "./ProductCard";

/* What a piece is, so gifts can be found without knowing who they are for. Toys
   sit with gifts, as that is how people shop for them. */
const KINDS = [
  { label: "All", types: null },
  { label: "Clothes", types: ["top", "bottom", "foot", "head"] },
  { label: "Gifts & toys", types: ["gift", "toy"] },
  { label: "Nursery", types: ["nursery"] },
] as const;

const CATEGORIES: (Category | "All")[] = ["All", "Baby", "Girls", "Boys", "Nursery"];
/* Derived from the products themselves rather than hardcoded, so adding a new
   shop to data/products.ts makes its chip appear, and a shop with nothing in it
   never shows a chip that returns an empty grid. */
const RETAILERS: (Retailer | "All")[] = [
  "All",
  ...([...new Set(products.map((p) => p.retailer))].sort() as Retailer[]),
];

function Chip({
  label,
  active,
  onClick,
  variant,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  variant: "category" | "retailer";
}) {
  const activeBg = variant === "category" ? "bg-terracotta" : "bg-ink";
  return (
    <button
      onClick={onClick}
      className={`font-body font-semibold text-sm px-5 py-2.5 rounded-pill transition-transform hover:-translate-y-0.5 ${
        active ? `${activeBg} text-card` : "bg-card text-ink border border-line"
      }`}
    >
      {label}
    </button>
  );
}

export type JournalFilter = { slug: string; title: string; kind: string; ids: string[] };

export default function ShopFilters({
  initialCategory,
  journal = [],
  initialJournal,
}: {
  initialCategory?: Category | "All";
  /** Live Journal posts and the pieces in each, for the "From the Journal" filter. */
  journal?: JournalFilter[];
  initialJournal?: string;
}) {
  const [category, setCategory] = useState<Category | "All">(initialCategory ?? "All");
  const [retailer, setRetailer] = useState<Retailer | "All">("All");
  const [kind, setKind] = useState<string>("All");
  const [post, setPost] = useState<string>(initialJournal ?? "All");
  // Piece id -> the posts it appears in, for the "seen in" line on each tile.
  const seenIn = useMemo(() => {
    const m = new Map<string, { slug: string; title: string }[]>();
    for (const j of journal) for (const id of j.ids) m.set(id, [...(m.get(id) ?? []), { slug: j.slug, title: j.title }]);
    return m;
  }, [journal]);
  const inPost = useMemo(() => new Set(journal.find((j) => j.slug === post)?.ids ?? []), [journal, post]);
  const [query, setQuery] = useState("");

  // /shop?q=pramsuit, from "See all in the shop" on the edits page.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setQuery(q);
  }, []);

  // The same rules as the search on /edits, applied to single pieces: every
  // word must match the start of a word in the piece's name, shop or kind, and
  // a price ("under £20") is checked against what the piece costs now, so a
  // sale price counts. An age in the query is ignored, as pieces have none.
  const parsed = useMemo(() => parseQuery(query), [query]);
  const searchable = useMemo(
    () =>
      new Map(
        products.map((p) => [p.id, normalise(`${p.name} ${p.retailer} ${p.category} ${p.type}`).split(" ")])
      ),
    []
  );

  const filtered = useMemo(
    () =>
      picturedFirst(products, site.showProductImages).filter((p) => {
        if (!((category === "All" || p.category === category) && (retailer === "All" || p.retailer === retailer))) return false;
        const k = KINDS.find((x) => x.label === kind);
        if (k?.types && !(k.types as readonly string[]).includes(p.type)) return false;
        if (post !== "All" && !inPost.has(p.id)) return false;
        if (parsed.words.length === 0 && parsed.maxPrice === null) return true;
        return pieceMatches(parsed, searchable.get(p.id) ?? [], p.onSale && p.salePrice ? p.salePrice : p.price);
      }),
    [category, retailer, kind, post, inPost, parsed, searchable]
  );

  return (
    <>
      <div className="flex flex-col gap-3.5 mb-6">
        <div className="max-w-2xl">
          <label htmlFor="shop-search" className="sr-only">
            Search the pieces
          </label>
          {/* 16px text on purpose, so iPhones don't zoom in when it is tapped. */}
          <input
            id="shop-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pieces: wellies under £20, coat, Next…"
            className="w-full rounded-pill bg-card border border-line px-5 py-3.5 text-[16px] text-ink placeholder:text-ink-faint focus:outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/20"
          />
        </div>
        <div className="flex gap-2.5 flex-wrap">
          {CATEGORIES.map((c) => (
            <Chip key={c} label={c} active={c === category} onClick={() => setCategory(c)} variant="category" />
          ))}
        </div>
        <div className="flex gap-2.5 flex-wrap">
          {KINDS.map((k) => (
            <Chip key={k.label} label={k.label} active={k.label === kind} onClick={() => setKind(k.label)} variant="category" />
          ))}
        </div>
        {journal.length > 0 && (
          <div className="flex gap-2.5 flex-wrap items-center" role="group" aria-label="Filter by Journal post">
            <span className="font-body font-bold text-xs tracking-widest uppercase text-terracotta mr-1">
              From the Journal
            </span>
            <Chip label="All" active={post === "All"} onClick={() => setPost("All")} variant="retailer" />
            {journal.map((j) => (
              <Chip key={j.slug} label={j.title} active={post === j.slug} onClick={() => setPost(j.slug)} variant="retailer" />
            ))}
          </div>
        )}
        <div className="flex gap-2.5 flex-wrap">
          {RETAILERS.map((r) => (
            <Chip key={r} label={r} active={r === retailer} onClick={() => setRetailer(r)} variant="retailer" />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} seenIn={seenIn.get(product.id)} source="shop" />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="text-ink-soft text-sm py-12 text-center">No pieces match that combination yet.</p>
      )}
    </>
  );
}
