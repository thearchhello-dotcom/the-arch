import type { Product, Retailer } from "@/lib/types";

/**
 * Turning a plain retailer link into one that actually earns.
 *
 * Approval alone pays nothing: a link to mamasandpapas.com is worth the same
 * after approval as before it. The network only credits a sale when the click
 * arrives through a tracked URL carrying the publisher's id and the
 * advertiser's id. That conversion is what this file does.
 *
 * Products keep their plain, human URL in `affiliateUrl`. It stays readable,
 * it survives a network change, and it is what gets checked when a product
 * goes out of stock. The tracking is applied at render time instead, in one
 * place, so a new programme is a line in PROGRAMMES rather than an edit to
 * every product from that shop.
 *
 * Skimlinks needs none of this — its script rewrites links in the browser
 * after the page loads, which is why Next and H&M links are left alone here.
 */

/** Gemma's Awin publisher id, read off a link generated in Awin's own deep
 *  link tool on 23 September 2026. Not a secret — it travels in the query
 *  string of every outbound link, which is how the network knows the click
 *  came from here. */
const AWIN_PUBLISHER_ID = "3098383";

/** Advertiser ids, per retailer, for programmes that are approved and live.
 *  A retailer missing from here links out plainly — which is the correct
 *  behaviour for one that is pending, rejected, or handled by Skimlinks. */
/** Gemma's UpPromote reference for Mabel & Fox, from the referral link in her
 *  UpPromote dashboard (approved 9 Oct 2026). UpPromote works by adding this to
 *  any page of the shop's own address, so there is no redirect: the link goes
 *  straight to the product with the reference on the end. Not a secret, it
 *  travels in every link a visitor clicks. */
const UPPROMOTE_REFS: Partial<Record<Retailer, string>> = {
  "Mabel & Fox": "12475520.uYCEmZwvV1Bu",
};

/** Single Sovrn Commerce links, by product id, made by hand in Gemma's Sovrn
 *  dashboard (21 Dec 2026). Sovrn reviews a new site only once one of its links
 *  is live and getting clicks, so this starts with one Next piece (the cream Little One pramsuit sold out the same morning, so the blue stripe one took its place). Clicks
 *  before approval earn nothing, but these pieces earned nothing before either.
 *  The plain link stays in data/products.ts for the product checker. */
const SOVRN_LINKS: Record<string, string> = {
  "next-blue-stripe-pramsuit": "https://sovrn.co/1ego1q5",
};

/** Shops whose links earn but whose photographs must NOT show yet, because the
 *  shop has not confirmed that The Arch may use them. Take a shop off this list
 *  the day they say yes.
 *
 *  Mabel & Fox came off this list on 19 Oct 2026. Jess Davis (Head of Brand and
 *  Growth) wrote on 16 Oct: "Yes you're able to use our website image for your
 *  boards." That is wording about boards, and Gemma decided to show their
 *  product photographs as tiles on the pages too. If they ever object, add
 *  "Mabel & Fox" back here and every one of their photographs goes off at once. */
const IMAGES_ON_HOLD: Retailer[] = [];

const PROGRAMMES: Partial<Record<Retailer, { network: "awin"; merchantId: string }>> = {
  "Mamas & Papas": { network: "awin", merchantId: "6526" },
  Scandiborn: { network: "awin", merchantId: "85735" }, // approved 28 Sep 2026
  Momcozy: { network: "awin", merchantId: "82545" }, // approved 29 Sep 2026
  "Silver Cross": { network: "awin", merchantId: "117735" }, // approved 27 Oct 2026
  "Tutti Bambini": { network: "awin", merchantId: "103277" }, // approved 28 Oct 2026
  // M&S, adidas and Debenhams go here as they are approved. schuh declined.
};

/**
 * The URL a product's button should point at.
 *
 * Falls back to the plain link whenever anything is missing, so a half-set-up
 * programme sends readers to the right page and simply earns nothing, rather
 * than producing a broken link that earns nothing AND loses the sale.
 */
export function affiliateHref(
  product: Pick<Product, "id" | "retailer" | "affiliateUrl">,
  source?: string
): string | undefined {
  const plain = product.affiliateUrl;
  if (!plain) return undefined;

  const sovrn = SOVRN_LINKS[product.id];
  if (sovrn) return sovrn;

  const upRef = UPPROMOTE_REFS[product.retailer];
  if (upRef) {
    try {
      const url = new URL(plain);
      url.searchParams.set("sca_ref", upRef);
      return url.toString();
    } catch {
      return plain;
    }
  }

  const programme = PROGRAMMES[product.retailer];
  if (!programme || !AWIN_PUBLISHER_ID) return plain;

  if (programme.network === "awin") {
    const params = new URLSearchParams({
      awinmid: programme.merchantId,
      awinaffid: AWIN_PUBLISHER_ID,
      ued: plain,
    });
    // Awin's clickref comes back in the transaction report, so a sale can be
    // traced to the page that earned it ("edit-snow-day-26", "shop").
    const ref = clickRef(source);
    if (ref) params.set("clickref", ref);
    return `https://www.awin1.com/cread.php?${params.toString()}`;
  }

  return plain;
}

/**
 * Where a click came from, in a form Awin keeps: lower case letters, numbers
 * and hyphens, 50 characters at most. "edit-snow-day-26", "journal-…", "shop".
 */
export function clickRef(source?: string): string | undefined {
  if (!source) return undefined;
  const ref = source.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50);
  return ref || undefined;
}

/** Whether a retailer's links are currently tracked, for the disclosure page
 *  and for checking at a glance which programmes are actually wired up. */
export function isTracked(retailer: Retailer): boolean {
  return Boolean((AWIN_PUBLISHER_ID && PROGRAMMES[retailer]) || UPPROMOTE_REFS[retailer]);
}

/**
 * Whether this retailer's photographs may be shown.
 *
 * Gemma's rule: the pictures go on for a shop at the moment that shop
 * approves her, and not before.
 *
 * Be straight about what that rests on. Approval plainly helps — before it
 * there is no relationship at all — but it is NOT the same as an explicit
 * licence to reuse a retailer's photography. Most affiliate terms do not
 * spell downstream image reuse out, and where it is not spelled out the
 * careful reading is that it has not been granted. I previously wrote here
 * that Awin's terms licence advertiser materials to publishers on the
 * programme; I had inferred that rather than read it, and it should not have
 * been stated as settled.
 *
 * Gemma knows this and has decided to run with it for approved retailers
 * while she asks them directly, which is hers to decide. The safeguards are
 * that it is one retailer at a time, that site.showProductImages turns every
 * photograph off everywhere in one word if anyone objects, and that a single
 * product's imageUrl can be deleted on its own.
 *
 * The larger version of this question is the Canva boards, which composite
 * several retailers' photographs into one branded graphic. Nothing here
 * touches that.
 *
 * Deliberately the same list that drives the tracked links, so the two can
 * never disagree: a shop whose links earn is a shop whose pictures show, and
 * when M&S is approved both switch on together from one line.
 *
 * This does not relax the other rule. Feeds and product pages both carry
 * model shots, and The Arch shows clothes, never children — so a photograph
 * still has to be a laydown before its address is stored at all.
 */
export function canShowImage(retailer: Retailer): boolean {
  return isTracked(retailer) && !IMAGES_ON_HOLD.includes(retailer);
}

/** Pieces that will show a photograph first, the rest after, each group keeping
 *  its catalogue order. A grid with the pictures at the top looks better and
 *  reads as more finished. It does favour shops that have approved The Arch, and
 *  the affiliate disclosure on the page already says some links earn. */
export function picturedFirst<T extends { retailer: Retailer; imageUrl?: string }>(
  items: T[],
  showImages: boolean
): T[] {
  const has = (p: T) => (showImages && p.imageUrl && canShowImage(p.retailer) ? 0 : 1);
  return [...items].sort((a, b) => has(a) - has(b));
}
