import type { Retailer } from "@/lib/types";

/**
 * Codes with an end date. They show on /codes and beside the pieces they cover
 * (components/PieceCode.tsx), and go by themselves the moment they end.
 *
 * They are kept apart from CODES in lib/discounts.ts on purpose: CODES also
 * prints on pins and captions, which can't take an old code back.
 *
 * These are from the Offers list in Gemma's Awin account (her screenshots, 29
 * December 2026). She tried them in a basket on the ClickGo stroller that night:
 * these two worked, DLYUK20 didn't, so it stays off. Only a code that has worked
 * goes on.
 *
 * No product data is imported here, so it can go in the browser.
 */
export type ShopOffer = {
  code: string;
  saving: string;
  rules: string[];
  /** Product ids it covers, when it isn't the whole shop. Empty: none on the site yet. */
  only?: string[];
  /** When it ends, in words, for /codes. */
  until: string;
  /** The day alone, for the short line beside a piece. */
  untilDay: string;
  /** The exact moment, in UTC. */
  ends: string;
};

/** Where two cover the same piece, the first one listed is the one shown. */
export const OFFERS: Partial<Record<Retailer, ShopOffer[]>> = {
  Momcozy: [
    {
      code: "AFCS25",
      saving: "25% off",
      rules: ["Not on gift cards", "Not on their Worry-Free Purchase add-on"],
      until: "3.59pm on 6 January 2027",
      untilDay: "6 January",
      ends: "2027-01-06T15:59:00Z",
    },
    {
      code: "DLYUK30",
      saving: "30% off four pieces",
      rules: [
        "Only on the ClickGo stroller, the CocoSway swing, the wearable breast pump bra and the one-piece Maternova belly band",
      ],
      only: [],
      until: "4.59pm on 30 September 2027",
      untilDay: "30 September",
      ends: "2027-09-30T15:59:00Z",
    },
  ],
};

/** A shop's codes that haven't ended yet. */
export function currentOffers(shop: Retailer, now: Date): ShopOffer[] {
  return (OFFERS[shop] ?? []).filter((o) => now < new Date(o.ends));
}

/** The code to show beside one piece, if there is one today. */
export function offerForPiece(shop: string, productId: string, now: Date): ShopOffer | undefined {
  return currentOffers(shop as Retailer, now).find((o) => !o.only || o.only.includes(productId));
}
