import { getProduct, priceOf } from "@/data/products";
import type { ListRow } from "@/components/OurList";
import { affiliateHref, canShowImage } from "@/lib/affiliate";
import { listKey } from "@/lib/listKey";
import { site } from "@/lib/site";
import type { Edit, Product } from "@/lib/types";

/** "Find me something else" is waiting for Gemma's yes, so for now it only shows in
 *  `npm run dev` and on Vercel previews. */
const SHOW_MORE = process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview";

/** An edit's pieces as rows for "Make it your list" (components/OurList.tsx).
 *  `source` names the page on every tracked link, "list-newborn-essentials". */
export function listRows(edit: Edit, source: string): ListRow[] {
  const toPiece = (group: string) => (x: Product) => ({
    key: listKey(x.id),
    id: x.id,
    name: x.name,
    retailer: x.retailer,
    price: priceOf(x),
    sized: Boolean(x.priceTo && x.priceTo > priceOf(x)),
    group,
    href: affiliateHref(x, source),
    image: site.showProductImages && canShowImage(x.retailer) ? x.imageUrl : undefined,
  });
  // A piece in two looks is still one thing to buy: it sits under the first.
  const seen = new Set<string>();
  return edit.looks.flatMap((look) => {
    const forList = toPiece(look.label);
    return look.productIds.flatMap((id) => {
      const p = getProduct(id);
      if (!p || seen.has(id)) return [];
      seen.add(id);
      const choice = edit.choices?.find((c) => c.ids[0] === id);
      return [
        {
          ...forList(p),
          optional: look.optional,
          choice: choice?.name,
          others: choice?.ids
            .slice(1)
            .map(getProduct)
            .filter((x): x is Product => Boolean(x))
            .map(forList),
          more: SHOW_MORE
            ? choice?.more
                ?.map(getProduct)
                .filter((x): x is Product => Boolean(x))
                .map(forList)
            : undefined,
        },
      ];
    });
  });
}
