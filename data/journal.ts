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
  {
    slug: "last-minute-stocking-fillers",
    title: "Last-minute stocking fillers for little ones (all under £15)",
    kind: "Gift guide",
    searchTitle: "Last-Minute Stocking Fillers for Babies & Toddlers Under £15",
    description: "Six small stocking fillers for babies and toddlers, all under £15 and all from Mabel & Fox, with the last order dates for Christmas.",
    intro: "The big presents are sorted, and then the stockings sneak up on you. These are six little fillers for babies and toddlers, every one under £15 and all from Mabel & Fox, so it's one order and one delivery. Order by the dates below and they should be with you in time for Christmas.",
    heroIds: ["mf-jr-maileg-mini-bunny", "mf-jr-ld-music-box-deer", "mf-jr-gamcha-beaded-star", "mf-jr-ks-magic-water-book", "mf-jr-meri-gingerbread-stickers", "mf-jr-speedy-monkey-car"],
    alsoLikeSlugs: ["stocking-fillers-26", "little-christmas-presents-26"],
    published: "2026-12-11",
    updated: "2026-12-11",
    instagram: "Stocking sorted 🎄\n\nThe big presents are done and then the stockings sneak up on you. Six little fillers for babies and toddlers, every one under £15 and all from Mabel & Fox, so it's one order and one delivery.\n\nStandard delivery order by Thursday 17 Dec, priority by 12pm on Tuesday 22 Dec. Every piece is linked and priced in the Journal.\n\nStyled by me in Cumbria 🌈\nLink in bio\n\n#stockingfillers #christmasgifts #babygifts #toddlergifts #ukmum",
    tiktok: "Six stocking fillers under £15 🎄\n\nBunny, music box, stickers, a pull back car and more, all from Mabel & Fox so it's one order. Order by Thu 17 Dec for standard delivery.\n\nEvery piece linked in the Journal.\n\nStyled by me in Cumbria 🌈 Link in bio\n\n#stockingfillers #christmasgifts #babygifts #toddlergifts #ukmum",
    tiktokHook: "Six stocking fillers under £15",
    body: [
      { type: "h2", text: "For babies" },
      { type: "p", text: "Three small things that fit in the top of a stocking." },
      { type: "products", ids: ["mf-jr-maileg-mini-bunny"] },
      { type: "p", text: "A tiny 13cm bunny, small enough to sit in the top of a stocking." },
      { type: "products", ids: ["mf-jr-ld-music-box-deer"] },
      { type: "p", text: "A sleepy little deer that plays a lullaby when you pull the wooden ring." },
      { type: "products", ids: ["mf-jr-gamcha-beaded-star"] },
      { type: "p", text: "A handmade star decoration for baby's first Christmas, one to bring out every year. It's in the sale, so the code below won't apply to it." },
      { type: "h2", text: "For toddlers" },
      { type: "p", text: "Three for the toddler who is already awake before you are." },
      { type: "products", ids: ["mf-jr-ks-magic-water-book"] },
      { type: "p", text: "Colour it in with just water and the pictures appear." },
      { type: "products", ids: ["mf-jr-meri-gingerbread-stickers"] },
      { type: "p", text: "Gingerbread stickers in a little slide-open box. In our house, stickers always win. These are in the sale too, so the code won't apply to them either." },
      { type: "products", ids: ["mf-jr-speedy-monkey-car"] },
      { type: "p", text: "Pull it back, let go and off it races across the kitchen floor. You get one car, picked at random. Age guidance differs by item, so check each product page before you buy." },
      { type: "callout", heading: "5% off at Mabel & Fox", text: "Use code THEARCH at checkout for 5% off. It works on orders over £30, one use per customer, and not on sale items. All six picks come to £62.46, and delivery is free over £75." },
      { type: "callout", heading: "Don't miss the last order dates", text: "Standard delivery: order by Thursday 17 December. Priority delivery: order by 12pm on Tuesday 22 December. Collection from their warehouse: order by 12pm on Wednesday 23 December and collect by 2pm on 24 December. Items sent straight from the brand (\"direct dispatch\") can have earlier dates, so check the product page if you're cutting it fine. Prices and stock were checked on 11 December 2026 and can change, and a few of these are low in stock." },
      { type: "note", text: "Happy stocking stuffing!" },
      { type: "note", text: "Gemma x" },
    ],
  },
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
