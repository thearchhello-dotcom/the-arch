import { products, costOf, getProduct } from "@/data/products";
import { publishedEdits } from "@/data/edits";
import { sale } from "@/data/sale";
import { affiliateHref, canShowImage, isTracked } from "@/lib/affiliate";
import { site } from "@/lib/site";
import type { Category, ItemType, Product, Retailer } from "@/lib/types";

/**
 * Everything /sale shows, worked out from the products and edits.
 *
 * A piece counts as reduced only when it is flagged AND its sale price is
 * genuinely lower than its usual price, so a half-entered flag can never show
 * a "saving" of nothing (or a negative one).
 */

export type SalePiece = {
  id: string;
  name: string;
  brand?: string;
  retailer: Retailer;
  category: Category;
  type: ItemType;
  was: number;
  now: number;
  save: number;
  /** Whole per cent off, rounded down so it never overstates the saving. */
  percent: number;
  /** Shops on an affiliate programme: shown first, with their photographs. */
  pays: boolean;
  /** The shop's photograph, only where that shop has approved The Arch. */
  image?: string;
  /** The button's link, tracked with clickref "sale" where the shop pays. */
  href?: string;
  /** The edits this piece is styled in, newest first, for "Styled in". */
  styledIn: { slug: string; title: string; look: string }[];
};

/** The Awin clickref and GA4 source for every link on the page. */
export const SOURCE = "sale";

const pennies = (n: number) => Math.round(n * 100);

function isReduced(p: Product): p is Product & { salePrice: number } {
  return Boolean(p.onSale && p.salePrice && pennies(p.salePrice) < pennies(p.price));
}

/** The sale page's pieces: paying shops first, then biggest saving first. */
export function salePieces(): SalePiece[] {
  return products
    .filter(isReduced)
    .filter((p) => !sale.hidden.includes(p.id))
    .map((p) => {
      const save = (pennies(p.price) - pennies(p.salePrice)) / 100;
      return {
        id: p.id,
        name: p.name,
        brand: p.brand,
        retailer: p.retailer,
        category: p.category,
        type: p.type,
        was: p.price,
        now: p.salePrice,
        save,
        percent: Math.floor((save / p.price) * 100),
        pays: isTracked(p.retailer),
        image: site.showProductImages && canShowImage(p.retailer) ? p.imageUrl : undefined,
        href: affiliateHref(p, SOURCE),
        styledIn: publishedEdits.flatMap((e) =>
          e.looks
            .filter((l) => l.productIds.includes(p.id))
            .slice(0, 1)
            .map((l) => ({ slug: e.slug, title: e.title, look: String(l.label) }))
        ),
      };
    })
    .sort((a, b) => Number(b.pays) - Number(a.pays) || b.save - a.save || a.now - b.now);
}

/** Whether the page should exist: switched on by hand, and with at least one
 *  reduced piece. Always on for `npm run dev` and Vercel preview builds (which
 *  sit behind Gemma's login), so the page can be checked before it opens. */
export function saleIsOpen(): boolean {
  const preview = process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview";
  return (sale.live || preview) && salePieces().length > 0;
}

/** The least a whole look must save to earn a card in "Whole looks, now for less". */
const MIN_LOOK_SAVING = 2;

export type CheaperLook = {
  slug: string;
  title: string;
  look: string;
  board?: string;
  palette: string[];
  /** The whole outfit at full price, and today. Exact figures, both. */
  was: number;
  now: number;
  save: number;
  /** True when a piece in it is size priced, so the total is a "from". */
  from: boolean;
  reduced: number;
  pieces: number;
};

/**
 * Whole outfits that cost less today because something in them is reduced,
 * biggest saving first. One per edit (its best saving), so a five-look edit
 * cannot fill the row. Shortlists are left out: they have no total to cut.
 */
export function cheaperLooks(): CheaperLook[] {
  const reduced = new Set(salePieces().map((p) => p.id));
  const best = new Map<string, CheaperLook>();
  for (const edit of publishedEdits) {
    for (const look of edit.looks) {
      if (look.kind === "shortlist" || look.hideTotal || look.perPiece) continue;
      const hits = look.productIds.filter((id) => reduced.has(id));
      if (!hits.length) continue;
      const items = look.productIds.map(getProduct).filter(Boolean) as Product[];
      const cost = costOf(look);
      const was = items.reduce((s, p) => s + p.price, 0);
      const save = (pennies(was) - pennies(cost.total)) / 100;
      // A few pence off a whole outfit is not worth a card.
      if (save < MIN_LOOK_SAVING) continue;
      const entry: CheaperLook = {
        slug: edit.slug,
        title: edit.title,
        look: String(look.label),
        board: edit.cardImage ?? edit.boardImage,
        palette: edit.palette,
        was,
        now: cost.total,
        save,
        from: cost.to > cost.total,
        reduced: hits.length,
        pieces: items.length,
      };
      const prev = best.get(edit.slug);
      if (!prev || entry.save > prev.save) best.set(edit.slug, entry);
    }
  }
  return [...best.values()].sort((a, b) => b.save - a.save);
}

/** "26 December 2026, 9am" from "2026-12-26T09:00". */
export function checkedLabel(iso = sale.checkedAt): string {
  const [date, time = ""] = iso.split("T");
  const [y, m, d] = date.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  let when = "";
  if (time) {
    const [h, min] = time.split(":").map(Number);
    const h12 = h % 12 === 0 ? 12 : h % 12;
    when = `, ${h12}${min ? `.${String(min).padStart(2, "0")}` : ""}${h < 12 ? "am" : "pm"}`;
  }
  return `${d} ${months[m - 1]} ${y}${when}`;
}
