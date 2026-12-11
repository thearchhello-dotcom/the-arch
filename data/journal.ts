import type { JournalPost } from "@/lib/types";
import { getProduct } from "@/data/products";

/**
 * THE JOURNAL
 * ===========
 * Gift guides, and anything else Gemma thinks of later. Newest first.
 *
 * To add a post: add an object to `journalPosts` below. A post is a list of
 * blocks, in order: `h2` (a heading), `p` (a paragraph) and `products` (a grid
 * of pieces by id from data/products.ts), plus `h3` for naming one pick. Pieces that are not in
 * data/products.ts yet are added there first, exactly as for an edit.
 *
 * Everything else follows by itself: the post page, the Journal list, the
 * sitemap, the Journal filter in the shop, and a "seen in" line on every piece
 * that appears in a post. `draft: true` hides a post. Set `published` when it
 * goes live and `updated` when its content really changes.
 *
 * Same rules as everywhere on the site: British English, no emoji in page copy,
 * styling only (never a claim that something was tested, or about quality or
 * safety, and never a review), no photographs of children.
 */
export const journalPosts: JournalPost[] = [
  // DRAFT: Gemma's first post, sent 10 Dec 2026, prices checked by her that day. The last order dates are hers and
  // run out after 22 Dec 2026: update or delete that box then. Recheck prices and stock on the day it is
  // published, set `published` and `updated`, and delete `draft`.
  {
    slug: "christmas-gifts-for-little-ones",
    title: "Christmas Gifts for Little Ones: Keepsakes They'll Treasure",
    kind: "Gift guide",
    searchTitle: "Christmas Gifts for Babies & Toddlers: Keepsake Picks",
    description: "Keepsake Christmas gifts for little ones – a keepsake box, cosy board books and nursery pieces, all hand-picked by a mum of two.",
    intro: "The best gifts for little ones are the ones that come back out every year: the box that holds their first cards, the book you read every Christmas Eve, the pieces that end up in the memory box. These are the gifts I'd choose myself. Every pick below is from Mabel & Fox, so you can get it all in one order.",
    heroIds: ["mf-jr-rifle-keepsake-box", "mf-jr-bbw-keeping-cosy", "mf-jr-wedge-mat-mr-goose", "mf-jr-ld-drawing-tablet"],
    published: "2026-12-10",
    updated: "2026-12-10",
    instagram: "Gifts they'll want to keep, not just open 🎁\n\nI've put together a little gift guide of keepsakes for the little ones: a fabric keepsake box for first cards and tiny treasures, two Brown Bear Wood books to read every Christmas Eve, a goose print changing mat for the nursery and a green drawing tablet for busy toddlers.\n\nIt's all from Mabel & Fox, so it's one order. For standard delivery order by Thursday 17 Dec, or by 12pm on Tuesday 22 Dec for priority.\n\nEvery piece is linked and priced in the Journal.\n\nStyled by me in Cumbria 🌈\nLink in bio\n\n#christmasgifts #giftguide #babygifts #keepsakes #ukmum",
    tiktok: "Gifts for little ones that come out every Christmas 🎄\n\nA keepsake box, two Brown Bear Wood books, a goose print changing mat and a drawing tablet, all from Mabel & Fox so it's one order. Order by Thu 17 Dec for standard delivery.\n\nEvery piece linked in the Journal.\n\nStyled by me in Cumbria 🌈 Link in bio\n\n#christmasgifts #giftguide #babygifts #keepsakes #ukmum",
    tiktokHook: "Gifts they'll keep, not just open",
    body: [
      { type: "h2", text: "Keepsakes" },
      { type: "p", text: "A fabric-covered box in Rifle Paper Co.'s Delphine floral print, with embroidered borders and a ribbon tab to close it. At 23.5 x 17.5cm it's the right size for first cards, hospital tags, letters and little books, so it keeps filling up year after year." },
      { type: "products", ids: ["mf-jr-rifle-keepsake-box"] },
      { type: "h2", text: "Books to read every Christmas" },
      { type: "p", text: "A board book with rhymes and 100 cosy things to spot, from Bear snuggled under a blanket to the Little Fawns reading by the fire. One for winter bedtimes." },
      { type: "products", ids: ["mf-jr-bbw-keeping-cosy"] },
      { type: "p", text: "A day in the woods with a father bear and his little one, who finds 100 hearts his dad has left for him. Little ones can count along, and it has a red foil cover." },
      { type: "products", ids: ["mf-jr-bbw-love-you-always"] },
      { type: "h2", text: "For the nursery" },
      { type: "p", text: "Green stripes and little geese in bow ties. It's a practical gift that doesn't look like one, and a thoughtful choice for parents-to-be or a baby's first Christmas." },
      { type: "products", ids: ["mf-jr-wedge-mat-mr-goose"] },
      { type: "h2", text: "For busy toddlers" },
      { type: "p", text: "A drawing tablet with a stylus, in a safari-print cover. It's one for car journeys, restaurant waits and the long afternoon after the presents are opened." },
      { type: "products", ids: ["mf-jr-ld-drawing-tablet"] },
      { type: "callout", heading: "5% off at Mabel & Fox", text: "Use code THEARCH at checkout for 5% off. It works on orders over £30, one use per customer, and not on sale items, so it won't apply to the Mr Goose changing mat while it's reduced." },
      { type: "callout", heading: "Don't miss the last order dates", text: "Mabel & Fox's personalised Christmas orders closed on Monday 30 November. For everything in this post, order by Thursday 17 December for standard shipping, or by 12pm on Tuesday 22 December for priority shipping. Free delivery kicks in over £75. Prices are as of 10 December 2026, when I wrote this guide, and can change." },
      { type: "note", text: "Happy gifting from The Arch!" },
      { type: "note", text: "Gemma x" },
    ],
  },
];

/** Drafts are visible while developing, and hidden in the built site. */
const showDrafts = process.env.NODE_ENV === "development";

/** What the live site renders, newest first. */
export const publishedPosts: JournalPost[] = journalPosts
  .filter((p) => showDrafts || !p.draft)
  .sort((a, b) => (b.published ?? "").localeCompare(a.published ?? ""));

export function getPost(slug: string) {
  return publishedPosts.find((p) => p.slug === slug);
}

/** Every piece in a post, once, in the order it first appears. Ids that are
 *  not in the catalogue are skipped rather than breaking the page. */
export function postProductIds(post: JournalPost): string[] {
  const seen = new Set<string>();
  for (const b of post.body) {
    if (b.type !== "products") continue;
    for (const id of b.ids) if (getProduct(id)) seen.add(id);
  }
  return [...seen];
}

/** For the shop: each live post and the pieces in it. */
export function journalForShop() {
  return publishedPosts.map((p) => ({ slug: p.slug, title: p.title, kind: p.kind, ids: postProductIds(p) }));
}
