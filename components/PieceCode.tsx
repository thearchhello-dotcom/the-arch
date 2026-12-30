"use client";

import { useSyncExternalStore } from "react";
import { offerForPiece } from "@/lib/offers";

const everyMinute = (tick: () => void) => {
  const t = setInterval(tick, 60_000);
  return () => clearInterval(t);
};

/**
 * The shop's code beside a piece it covers, until the moment it ends.
 *
 * Edit pages are built once, at deploy, so the date is checked in the reader's
 * browser instead: a page built last week never shows a code that has ended.
 * The price and every total stay as they are without the code.
 */
export default function PieceCode({ retailer, productId }: { retailer: string; productId: string }) {
  const offer = useSyncExternalStore(
    everyMinute,
    () => offerForPiece(retailer, productId, new Date()),
    () => undefined
  );
  if (!offer) return null;
  return (
    <span className="block text-xs font-semibold leading-snug text-terracotta">
      {offer.saving} with code {offer.code}, until {offer.untilDay}
    </span>
  );
}
