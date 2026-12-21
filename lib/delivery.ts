/**
 * Free delivery thresholds for the shops that pay, read off each shop's own
 * site. Only paying shops are listed: the point of the "to go" line is a
 * bigger basket at a shop that earns. Shops change these, so re-read them
 * when you re-check prices and move `checkedAt` on.
 *
 * `note` is said beside the gap when the threshold has a catch.
 */
export const deliveryCheckedAt = "21 December 2026";

export const freeDelivery: Record<string, { over: number; note?: string }> = {
  Scandiborn: { over: 65 },
  "Mabel & Fox": { over: 75 },
  "Mamas & Papas": { over: 40, note: "not furniture" },
  "Tutti Bambini": { over: 50 },
};
