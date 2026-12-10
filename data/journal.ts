import type { JournalPost } from "@/lib/types";
import { getProduct } from "@/data/products";

/**
 * THE JOURNAL
 * ===========
 * Gift guides, and anything else Gemma thinks of later. Newest first.
 *
 * To add a post: add an object to `journalPosts` below. A post is a list of
 * blocks, in order: `h2` (a heading), `p` (a paragraph) and `products` (a grid
 * of pieces by id from data/products.ts). Pieces that are not in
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
export const journalPosts: JournalPost[] = [];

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
