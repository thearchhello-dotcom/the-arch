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
  // DRAFT: Gemma's first post, sent 10 Dec 2026. Needs links and prices for the pieces whose ids start with
  // TODO- (add them to data/products.ts, then put the real ids here), and the two Mabel & Fox personalised
  // pieces in the pair-it-with line. The last order dates were given by Gemma: update or delete that section
  // after 22 Dec 2026. To publish: set `published` and `updated`, delete `draft`.
  {
    slug: "christmas-gifts-for-little-ones",
    title: "Christmas Gifts for Little Ones: Keepsakes They'll Treasure",
    kind: "Gift guide",
    searchTitle: "Christmas Gifts for Babies & Toddlers: Keepsake Picks",
    description: "Keepsake Christmas gifts for babies and toddlers: a personalised stocking, picture books, a nursery piece and a toddler favourite, with every pick linked and priced.",
    intro: "The best gifts for little ones are the ones that come back out every year: the stocking with their name on, the book you read every Christmas Eve, the pieces that end up in the memory box. These are the gifts I'd choose myself.",
    draft: true,
    plannedFor: "10 Dec 2026",
    body: [
      { type: "h2", text: "Personalised keepsakes" },
      { type: "h3", text: "Mabel & Fox: Personalised Green Gingham Stocking with Velvet Bow" },
      { type: "p", text: "Classic green gingham, a velvet bow and their name stitched down the side. It looks lovely hanging on the mantelpiece on Christmas Eve, and it's one to bring out every year. Personalised orders for this Christmas have closed, so this is one to save for next year's stocking or a birthday." },
      { type: "products", ids: ["mf-green-gingham-stocking"] },
      { type: "p", text: "Next year, pair it with the Mabel & Fox Personalised Christmas Eve Box or the Personalised Christmas Treat Board, for leaving Santa's mince pie and carrot." },
      { type: "products", ids: ["mf-personalised-christmas-eve-box", "mf-personalised-christmas-treat-board"] },
      { type: "h2", text: "Books to read every Christmas" },
      { type: "h3", text: "Brown Bear Wood: The Twelve Days of Christmas" },
      { type: "p", text: "A festive retelling with twelve presents to find on the pages, so it's part game as well as a story. It's a board book, and a nice one to bring out each December." },
      { type: "products", ids: ["mf-brown-bear-twelve-days"] },
      { type: "h3", text: "Paige Tate & Co.: I've Loved You from the Start" },
      { type: "p", text: "A story with a mother duck and her duckling on the cover. It's the kind of book you might want to write an inscription in, and an easy gift for a new baby or a first Christmas." },
      { type: "products", ids: ["TODO-paige-tate-loved-you-from-the-start"] },
      { type: "h2", text: "For the nursery" },
      { type: "h3", text: "Mabel & Fox: Wedge Baby Changing Mat, Mr Goose" },
      { type: "p", text: "Green stripes and little geese in bow ties. It's a practical gift that doesn't look like one, and a thoughtful choice for parents-to-be or a baby's first Christmas." },
      { type: "products", ids: ["TODO-mf-wedge-changing-mat-mr-goose"] },
      { type: "h2", text: "For busy toddlers" },
      { type: "h3", text: "Little Dutch: Green Drawing Tablet, Safari Friends" },
      { type: "p", text: "A drawing tablet with a stylus, in a safari-print cover. It's one for car journeys, restaurant waits and the long afternoon after the presents are opened." },
      { type: "products", ids: ["TODO-little-dutch-drawing-tablet-safari"] },
      { type: "h2", text: "Don't miss the last order dates" },
      { type: "p", text: "Mabel & Fox's personalised Christmas orders closed on Monday 30 November. For their other pieces, order by Thursday 17 December for standard shipping, or by 12pm on Tuesday 22 December for priority shipping. Other shops have their own dates, so check each shop's delivery page." },
      { type: "p", text: "Happy gifting from The Arch." },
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
