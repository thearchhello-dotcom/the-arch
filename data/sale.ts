/**
 * The January Sale Edit (/sale): the few things set by hand.
 *
 * Everything else on the page fills itself from data/products.ts. Mark a piece
 * `onSale: true` with its `salePrice` and it appears on /sale, on every edit
 * that uses it (with that look's total updated), and in the "looks that got
 * cheaper" row. Take the flag off and it goes from all of them at once.
 *
 * The page is hidden (a 404, out of the menu and the sitemap) until `live` is
 * true, and hides itself again if no piece is on sale, so there is never an
 * empty sale page. Drafts show on `npm run dev` whatever `live` says, so the
 * page can be previewed before it opens.
 */

export const sale = {
  /** Gemma's "go". Set by hand on the morning, never from the date. */
  live: true,

  /** When the sale prices were last read off the shops' own pages, as an ISO
   *  date and time. Printed at the top of the page as "Prices correct as of".
   *  Update it every time the prices are checked again. */
  checkedAt: "2026-12-20T21:30",

  /** The page's name on the page itself. */
  title: "The January Sale Edit",

  /** What a parent would search for: the page title in Google and the lead of
   *  the Pinterest pin. Distinct from every edit's searchTitle. */
  searchTitle: "Kids' and baby clothes in the January sales, priced up",

  /** One or two sentences in Gemma's voice under the title. No claims about
   *  the products, just what the page is. */
  intro:
    "Pieces from my edits that have dropped in the sales, with what you save on each one and which look it came from.",

  /** Gemma's sale looks, by edit slug, shown in their own row at the top once
   *  she has styled them. Leave empty until then. */
  featured: ["grow-into-it", "dream-nursery"] as string[],

  /** Pieces left out of the page even though they are on sale (a reduced piece
   *  that sold out in most sizes, say), by product id. */
  hidden: [
    "sb-bfc-trike-4-in-1", // sold out at Scandiborn, 20 Dec
    "matalan-skating-pumpkin-sweat", // sold out at Matalan, 20 Dec
  ] as string[],
};
