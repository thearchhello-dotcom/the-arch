import { edits } from "@/data/edits";
import { getProduct, priceOf } from "@/data/products";
import type { Product, Retailer } from "@/lib/types";

/**
 * The figures for /newborn-cost ("What a newborn really costs"), worked out
 * from the Newborn Essentials tick list so they always match it. Nothing here
 * is typed in by hand: change a price in data/products.ts and every figure on
 * the page follows.
 *
 * For each thing on the list (a Moses basket, the vests) it takes every option
 * Gemma picked for it, including the "Find me something else" ones, and finds
 * the cheapest and the dearest. "Her picks" is the first option of each, which
 * is the soft neutrals list on the edit.
 */

export const NEWBORN_SLUG = "newborn-essentials";

export type Thing = { name: string; options: Product[]; low: number; high: number; pick: Product };
export type Group = { label: string; optional: boolean; things: Thing[]; low: number; high: number; pick: number };

/** Looks whose choices go together option by option: the crib sheets only fit
 *  their own crib, so the first crib goes with the first sheets, and so on. */
const PAIRED = new Set(["Next to me"]);

/** A thing's name for a sentence: "changing bag", "Moses basket mattress". */
const plain = (s: string) => s.replace(/^The /, "").toLowerCase().replace(/\bmoses\b/g, "Moses");

const round = (n: number) => Math.round(n * 100) / 100;
const sum = (ns: number[]) => round(ns.reduce((s, n) => s + n, 0));
const isProduct = (p: Product | undefined): p is Product => Boolean(p);

export function newbornCost() {
  const edit = edits.find((e) => e.slug === NEWBORN_SLUG);
  if (!edit) throw new Error("Newborn Essentials is missing from data/edits.ts");

  const thing = (name: string, ids: string[]): Thing => {
    const options = ids.map(getProduct).filter(isProduct);
    const prices = options.map(priceOf);
    return { name, options, low: Math.min(...prices), high: Math.max(...prices), pick: options[0] };
  };

  const groups: Group[] = edit.looks.map((look) => {
    let things: Thing[];
    if (PAIRED.has(look.label)) {
      // One thing: crib and its sheets, priced together.
      const sets = look.productIds.map((id) => {
        const c = edit.choices?.find((x) => x.ids[0] === id);
        return (c ? c.ids : [id]).map(getProduct);
      });
      const n = Math.min(...sets.map((s) => s.length));
      const combos = Array.from({ length: n }, (_, i) => sets.map((s) => s[i]).filter(isProduct));
      const prices = combos.map((ps) => sum(ps.map(priceOf)));
      things = [{
        name: "bedside crib and its sheets",
        options: combos.map((ps) => ps[0]),
        low: Math.min(...prices),
        high: Math.max(...prices),
        pick: combos[0][0],
      }];
      const pick = prices[0];
      return { label: look.label, optional: Boolean(look.optional), things, low: things[0].low, high: things[0].high, pick };
    } else if (look.kind === "shortlist") {
      // A bouncer or a swing: one thing, bought once, from all the options.
      const ids = look.productIds.flatMap((id) => {
        const c = edit.choices?.find((x) => x.ids[0] === id);
        return c ? [...c.ids, ...(c.more ?? [])] : [id];
      });
      things = [thing("bouncer or swing", ids)];
    } else {
      things = look.productIds.map((id) => {
        const c = edit.choices?.find((x) => x.ids[0] === id);
        return c ? thing(plain(c.name), [...c.ids, ...(c.more ?? [])]) : thing(plain(getProduct(id)?.name ?? id), [id]);
      });
    }
    return {
      label: look.label,
      optional: Boolean(look.optional),
      things,
      low: sum(things.map((t) => t.low)),
      high: sum(things.map((t) => t.high)),
      pick: sum(things.map((t) => priceOf(t.pick))),
    };
  });

  const essentials = groups.filter((g) => !g.optional);
  const extras = groups.filter((g) => g.optional);
  const things = essentials.flatMap((g) => g.things);
  const picks = things.map((t) => t.pick);

  const byShop = new Map<Retailer, number>();
  for (const p of picks) byShop.set(p.retailer, (byShop.get(p.retailer) ?? 0) + 1);

  const onSale = picks.filter((p) => p.onSale && p.salePrice && p.salePrice < p.price);
  const dearest = [...things].sort((a, b) => b.high - b.low - (a.high - a.low))[0];

  return {
    edit,
    checked: edit.updated ?? edit.published ?? "",
    groups,
    essentials: {
      count: things.length,
      low: sum(essentials.map((g) => g.low)),
      high: sum(essentials.map((g) => g.high)),
      pick: sum(essentials.map((g) => g.pick)),
    },
    extras: {
      low: sum(extras.map((g) => g.low)),
      high: sum(extras.map((g) => g.high)),
    },
    everything: {
      low: sum(groups.map((g) => g.low)),
      high: sum(groups.map((g) => g.high)),
    },
    shops: [...byShop.entries()].sort((a, b) => b[1] - a[1]),
    sale: { count: onSale.length, saving: sum(onSale.map((p) => p.price - priceOf(p))) },
    biggestGap: dearest,
    // How many options there were for the things that had a choice.
    optionCounts: (() => {
      const ns = groups.flatMap((g) => g.things).map((t) => t.options.length).filter((n) => n > 1);
      return { min: Math.min(...ns), max: Math.max(...ns) };
    })(),
  };
}
