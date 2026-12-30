import type { Edit } from "@/lib/types";
import { costOf, getProduct } from "@/data/products";
import { adPin } from "@/lib/disclosure";
import { codeLineFor, codeLineForPieces } from "@/lib/discounts";
import { editMoney, socialUrl } from "@/lib/social";

/**
 * Pinterest copy for an edit, worked out from the edit itself.
 *
 * Gemma was writing this by hand each time from a scratch file that went stale
 * the moment a price changed. Generating it means the figure in the pin always
 * matches the figure on the board and on the page — which is the one thing
 * that has to be true, because the whole promise of the site is that the
 * number is real.
 *
 * Pinterest is a search engine before it is a social network, so the title
 * front-loads what someone types: what it is, who it is for, what it costs.
 */
const PIN_TITLE_MAX = 100;

/** Pinterest cuts a description off at 500 characters. */
const PIN_DESC_MAX = 500;

/** Says so when pieces are in the sale, because a sale is said out loud
 *  everywhere on this site. Worked out from the same onSale flags that put the
 *  reduced price on the page, so it cannot disagree with the price in the pin. */
function saleLine(items: ({ onSale?: boolean } | undefined)[]): string | undefined {
  const real = items.filter(Boolean);
  const onSale = real.filter((p) => p!.onSale).length;
  if (!onSale) return undefined;
  if (real.length === 1) return "On sale at the moment.";
  return onSale === real.length ? "All on sale at the moment." : "Some pieces are on sale at the moment.";
}

/** Adds the sale line just before the closing sentence, but only when the
 *  result still fits: a pin that is cut off mid-sentence is worse than one that
 *  says nothing about the sale. */
function withSale(parts: (string | number | false | undefined)[], sale: string | undefined): string {
  const base = parts.filter(Boolean) as string[]; // drops "", false, undefined and the 0 that `shops.length && …` gives
  if (!sale) return base.join(" ");
  const last = base.length - 1;
  const withIt = [...base.slice(0, last), sale, base[last]].join(" ");
  return withIt.length + "Ad: ".length <= PIN_DESC_MAX ? withIt : base.join(" ");
}

/** At most 100 characters, cut at a word rather than mid-word. */
function fitTitle(t: string): string {
  if (t.length <= PIN_TITLE_MAX) return t;
  const cut = t.slice(0, PIN_TITLE_MAX - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,—-]s*$/, "") + "…";
}

export function pinCopy(edit: Edit) {
  // Tagged, so a visit from the pin shows as Pinterest in Analytics and Awin.
  const url = socialUrl(`/edits/${edit.slug}`, "pinterest", "pin");
  const items = edit.looks.flatMap((l) => l.productIds.map(getProduct)).filter(Boolean);
  const shops = [...new Set(items.map((p) => p!.retailer))];
  const costs = edit.looks.filter((l) => !l.hideTotal).map(costOf).filter((c) => c.from > 0);
  const low = costs.length ? Math.min(...costs.map((c) => c.from)) : 0;
  // The same words as the link previews and the feed: "£38.50 all in" for a
  // single outfit, "from £12.00" for anything with more than one look.
  const money = editMoney(edit) ?? "";

  const shopList =
    shops.length <= 3
      ? shops.join(", ")
      : `${shops.slice(0, 3).join(", ")} and ${shops.length - 3} more`;

  // The money goes straight after the edit's name ("Easter outfit, £38.50 all
  // in"), so the total is in the first words someone sees; the search title
  // follows for Pinterest search. Pinterest cuts a title off at 100
  // characters, so the search title is dropped first, then trimmed at a word.
  const lead = edit.searchTitle ?? `${edit.looks.length} for babies and children`;
  const named = money ? `${edit.title}, ${money}` : edit.title;
  const long = `${named}: ${lead}`;
  const title = fitTitle(long.length <= PIN_TITLE_MAX ? long : named);

  const description = withSale(
    [
      // The total first, then what the edit is.
      money &&
        (money.startsWith("pieces from")
          ? `${money[0].toUpperCase()}${money.slice(1)}, every one linked.`
          : !edit.wholeTotal && edit.looks.some((l) => l.kind === "shortlist")
            ? `Prices from £${low.toFixed(2)}, every piece linked.`
            : money.endsWith("all in")
              ? `The whole thing, added up: ${money}.`
              : `${costs.length} looks, ${money}, every piece linked and added up.`),
      edit.description,
      shops.length && `From ${shopList}.`,
      codeLineForPieces(items),
      "Shop every piece at thearchedits.co.uk",
    ],
    saleLine(items)
  );
  const adDescription = adPin(description);

  const about = `${edit.title} ${edit.searchTitle ?? ""}`.toLowerCase();
  const seasonal = about.includes("halloween")
    ? "#halloweenkids"
    : about.includes("christmas")
      ? "#christmasgifts"
      : edit.season?.toLowerCase().includes("autumn")
        ? "#autumnoutfits"
        : "#kidsoutfits";
  // Five at most: Gemma's rule for every post.
  const tags = [...new Set([seasonal, "#kidsfashion", "#kidsstyle", "#babyclothes", "#ukmum"])]
    .slice(0, 5)
    .join(" ");

  // `full` ends with the URL as well, since pasting the lot into a pin and
  // then hunting for the link separately is the fiddly bit on a phone.
  return { title, description: adDescription, tags, url, full: `${title}\n\n${adDescription}\n\n${tags}\n\n${url}` };
}

/**
 * Pin copy for a single look, so one edit can be four pins rather than one.
 *
 * Pinterest rewards volume of distinct pins far more than it rewards one
 * perfect one, and each of these lands on the same edit page — so four pins
 * is four chances to be found for the price of one piece of work.
 *
 * The title leads with who it is for and what it costs, because that is what
 * someone types. The description names the actual garments, which is what
 * makes it findable for "checkerboard jumper" rather than only for "knitwear".
 */
export function pinCopyForLook(edit: Edit, look: Edit["looks"][number]) {
  const url = socialUrl(`/edits/${edit.slug}`, "pinterest", "pin");
  const items = look.productIds.map(getProduct).filter(Boolean) as ReturnType<
    typeof getProduct
  >[];
  const cost = costOf(look);
  const sized = cost.to !== cost.from;
  const money = cost.from > 0 ? `${sized ? "from " : ""}£${cost.from.toFixed(2)}` : "";

  const shops = [...new Set(items.map((p) => p!.retailer))];
  const pieces = items.map((p) => p!.name.toLowerCase());
  const ages = look.ages ? ` (${look.ages})` : "";

  // A shortlist is a choice, not an outfit: "3 to choose from, from £12.00",
  // never "the whole outfit", which would claim they are bought together.
  const shortlist = look.kind === "shortlist";
  const title = !money
    ? `${look.label} — ${edit.title}`
    : shortlist
      ? `${look.label} — ${items.length} to choose from, from £${cost.from.toFixed(2)}`
      : `${look.label} — the whole ${look.noun ?? "outfit"}, ${money}`;

  const description = withSale(
    [
    shortlist
      ? `${look.label}${ages}${look.choose === "" ? "" : `, choose ${look.choose ?? "one"}`}: ${listOf(pieces)}.`
      : `${look.label}${ages}: ${listOf(pieces)}.`,
    money &&
      (shortlist
        ? `From £${cost.from.toFixed(2)} to £${cost.to.toFixed(2)}.`
        : `The whole ${look.noun ?? "outfit"}${sized ? ", from" : ","} ${money.replace(/^from /, "")}.`),
    shops.length === 1
      ? shortlist
        ? `All from ${shops[0]}.`
        : `All from ${shops[0]} — one delivery.`
      : `From ${listOf(shops)}.`,
    codeLineForPieces(items),
    `Part of ${edit.title}. Every piece linked at thearchedits.co.uk`,
    ],
    saleLine(items)
  );
  const adDescription = adPin(description);

  const tags = [
    "#kidsfashion",
    "#kidsoutfits",
    look.label.toLowerCase().includes("baby") ? "#babyclothes" : "#kidsstyle",
    "#ukmum",
  ].join(" ");

  return { title, description: adDescription, tags, url, full: `${title}\n\n${adDescription}\n\n${tags}\n\n${url}` };
}

/**
 * A pin for one single piece.
 *
 * Pinterest shows shops' own product pins under every pin, so a pin that is only
 * "a stocking, £27.99" gives the shop the click. These lead with the piece (it is
 * what people search for) but the reason to click is the site: the whole edit,
 * every piece priced up in one place. Says nothing about the product beyond its
 * name and price, so no claims.
 */
export function pinCopyForPiece(edit: Edit, product: NonNullable<ReturnType<typeof getProduct>>) {
  const url = socialUrl(`/edits/${edit.slug}`, "pinterest", "pin");
  const now = product.onSale && product.salePrice ? product.salePrice : product.price;
  const sized = product.priceTo && product.priceTo > now;
  const fmt = (n: number) => `£${Number.isInteger(n) ? n.toFixed(0) : n.toFixed(2)}`;
  const money = sized ? `from ${fmt(now)}` : fmt(now);
  const count = new Set(edit.looks.flatMap((l) => l.productIds)).size;

  const title = fitTitle(`${product.name}, ${money}`);
  const description = adPin(
    [
      `${product.name}, ${money}.`,
      count > 1
        ? `One of ${count} pieces in ${edit.title}, every one priced up in one place.`
        : `Priced up in ${edit.title}.`,
      product.onSale && product.salePrice ? `On sale at the moment, was ${fmt(product.price)}.` : false,
      codeLineFor(product),
      "See the whole edit at thearchedits.co.uk",
    ]
      .filter(Boolean)
      .join(" ")
  );

  const about = `${edit.title} ${edit.searchTitle ?? ""}`.toLowerCase();
  const seasonal = about.includes("halloween")
    ? "#halloweenkids"
    : about.includes("christmas")
      ? "#christmasgifts"
      : edit.season?.toLowerCase().includes("autumn")
        ? "#autumnoutfits"
        : "#kidsoutfits";
  const tags = [...new Set([seasonal, "#kidsfashion", "#kidsstyle", "#babyclothes", "#ukmum"])].slice(0, 5).join(" ");

  return { title, description, tags, url, full: `${title}

${description}

${tags}

${url}` };
}

/** "a, b and c" — Pinterest descriptions read as prose, not as a list. */
function listOf(xs: string[]): string {
  if (xs.length <= 1) return xs[0] ?? "";
  return `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
}
