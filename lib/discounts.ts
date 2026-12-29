import type { Product, Retailer } from "@/lib/types";
import { priceOf } from "@/data/products";

/**
 * Discount codes Gemma has from the shops she works with, and the rules the shop
 * set. A code is only ever shown on a piece it applies to: over the minimum spend
 * and not in the sale. Say the rules every time, never "5% off everything".
 *
 * Add a shop here when it gives her a code. Mabel & Fox: THEARCH, 5%, minimum
 * spend £30, one use per customer, no sale or dropship items (email from Jess
 * Davis, 16 Oct 2026).
 */
export type ShopCode = {
  code: string;
  minSpend: number;
  line: string;
  /** For the /codes page: the saving, and the rules in full. */
  saving: string;
  rules: string[];
  /** When the shop confirmed the code, as said on /codes. */
  confirmed: string;
};

export const CODES: Partial<Record<Retailer, ShopCode>> = {
  "Mabel & Fox": {
    code: "THEARCH",
    minSpend: 30,
    saving: "5% off",
    rules: ["Orders over £30", "One use per customer", "Not on sale items", "Not on furniture"],
    confirmed: "16 October 2026",
    line: "Use code THEARCH for 5% off at Mabel & Fox. Orders over £30, one use per customer, not on sale items.",
  },
};

/**
 * Codes with an end date, shown on /codes only. They are kept apart from CODES
 * on purpose: CODES also prints on edits, pins and captions, which can't take
 * an old code back once it ends.
 *
 * These are from the Offers list in Gemma's Awin account (her screenshots, 29
 * December 2026). Nobody has placed an order with them, so the page tells
 * readers to check the total drops before they pay.
 *
 * `ends` is the exact moment in UTC; the code leaves the page by itself then.
 * `until` is the last full day, or the time, in words.
 */
export type ShopOffer = {
  code: string;
  saving: string;
  rules: string[];
  until: string;
  ends: string;
};

export const OFFERS: Partial<Record<Retailer, ShopOffer[]>> = {
  Momcozy: [
    {
      code: "AFCS25",
      saving: "25% off",
      rules: ["Not on gift cards", "Not on their Worry-Free Purchase add-on"],
      until: "3.59pm on 6 January 2027",
      ends: "2027-01-06T15:59:00Z",
    },
    {
      code: "DLYUK30",
      saving: "30% off four pieces",
      rules: [
        "Only on the ClickGo stroller, the CocoSway swing, the wearable breast pump bra and the one-piece Maternova belly band",
      ],
      until: "4.59pm on 30 September 2027",
      ends: "2027-09-30T15:59:00Z",
    },
    {
      code: "DLYUK20",
      saving: "20% off",
      rules: ["For their weekly deal, so it may not come off every piece"],
      until: "30 August 2027",
      ends: "2027-08-31T02:58:00Z",
    },
  ],
};

/** A shop's codes that haven't ended yet. */
export function currentOffers(shop: Retailer, now: Date): ShopOffer[] {
  return (OFFERS[shop] ?? []).filter((o) => now < new Date(o.ends));
}

/** The line to print for this piece, or undefined when no code applies. */
export function codeLineFor(product: Product): string | undefined {
  const c = CODES[product.retailer];
  if (!c) return undefined;
  if (product.onSale) return undefined;
  if (priceOf(product) < c.minSpend) return undefined;
  return c.line;
}

/** The line for a set of pieces (an edit, or one look): printed once, and only
 *  when at least one piece in it qualifies. The rules sit in the line itself,
 *  so a caption never says more than the shop's terms allow. */
export function codeLineForPieces(products: (Product | undefined)[]): string | undefined {
  for (const p of products) {
    const line = p && codeLineFor(p);
    if (line) return line;
  }
  return undefined;
}
