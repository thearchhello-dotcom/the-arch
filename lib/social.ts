import type { Edit } from "@/lib/types";
import { costOf, getProduct, priceOf } from "@/data/products";

// The link helpers live in socialLinks.ts (safe for the browser); they are
// passed through here so server code has one place to import from.
export * from "@/lib/socialLinks";

/**
 * What an edit costs, said the way the site says it everywhere else, for the
 * front of titles, pins and link previews.
 *
 *  - One outfit: "£38.50 all in" ("from £38.50 all in" if anything in it is
 *    size priced).
 *  - Several looks or a shortlist: "from £12.00", the least any look costs,
 *    because no single figure is the whole edit.
 *  - Every total hidden: "pieces from £3.95", the cheapest piece.
 *  - Nothing priced at all: undefined, and the title goes without.
 */
export function editMoney(edit: Edit): string | undefined {
  if (edit.wholeTotal) {
    const costs = edit.looks.filter((l) => !l.optional).map(costOf);
    const from = costs.reduce((s, c) => s + c.from, 0);
    const sized = costs.some((c) => c.to !== c.from);
    return from > 0 ? `${sized ? "from " : ""}£${from.toFixed(2)} all in` : undefined;
  }
  const looks = edit.looks.filter((l) => !l.hideTotal);
  const costs = looks.map(costOf).filter((c) => c.from > 0);
  const fmt = (n: number) => `£${n.toFixed(2)}`;
  if (!costs.length) {
    // Every total is hidden (a gift guide, a storage edit): the cheapest piece
    // is still a true figure, said as such.
    const prices = edit.looks
      .flatMap((l) => l.productIds.map(getProduct))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .map(priceOf)
      .filter((n) => n > 0);
    return prices.length ? `pieces from ${fmt(Math.min(...prices))}` : undefined;
  }
  if (costs.length === 1 && costs[0].kind === "outfit") {
    const sized = costs[0].to !== costs[0].from;
    return `${sized ? "from " : ""}${fmt(costs[0].from)} all in`;
  }
  return `from ${fmt(Math.min(...costs.map((c) => c.from)))}`;
}

/** What each separate buy in an edit costs at the least: one figure per look, or
 *  a single figure for an edit that is one basket. */
export function editTotals(edit: Edit): number[] {
  const per = (looks: Edit["looks"]) => looks.map((l) => costOf(l).from).filter((t) => t > 0);
  if (!edit.wholeTotal) return per(edit.looks);
  return [per(edit.looks.filter((l) => !l.optional)).reduce((s, n) => s + n, 0)].filter((t) => t > 0);
}

/** "pieces from £3.95" becomes "Pieces from £3.95", for a line on its own. */
export function capitalise(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** The edit's name with the money straight after it: "Easter outfit, £38.50
 *  all in". Used for link previews, the share buttons and the Pinterest feed. */
export function editShareTitle(edit: Edit): string {
  const money = editMoney(edit);
  const name = money ? `${edit.title}, ${money}` : edit.title;
  return edit.searchTitle ? `${name}: ${edit.searchTitle}` : name;
}
