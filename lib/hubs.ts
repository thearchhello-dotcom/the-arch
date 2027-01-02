import { publishedEdits } from "@/data/edits";

/**
 * The category pages: /nursery, /baby, /toddler, /christmas, /halloween, and
 * /checklists.
 *
 * Added 21 December 2026 so Google has a real page for the broad searches
 * ("nursery ideas", "baby outfits", "Christmas outfits for kids"). The shop's
 * category filter (/shop?category=Baby) can't do that job: Google treats a
 * filtered address as the same page as /shop.
 *
 * Each page lists the published edits named here, newest first (the order of
 * data/edits.ts, not the order below). When a new edit goes live, add its slug
 * to every page it belongs on. A draft or unknown slug is simply skipped.
 *
 * A page opens by itself when the first edit named on it goes live. Until then
 * it is a 404 and nothing links to it. That is how /checklists waits for its
 * first list without anyone having to switch it on.
 *
 * The intros are in Gemma's voice and say only what she did, never claims
 * about products. Keep each page's searchTitle distinct from every edit's.
 */

export type Hub = {
  slug: string;
  /** The tile and menu label, and the H1. */
  name: string;
  /** The Google title, about 45 to 55 characters. */
  searchTitle: string;
  description: string;
  intro: string;
  editSlugs: string[];
  /** Always first, in this order. Everything else follows, newest first. */
  topSlugs?: string[];
  /** What the page counts, when it isn't "edit". */
  noun?: string;
  /** Sits in the main menu beside Edits, rather than with the categories. */
  mainMenu?: boolean;
  /** Cards show the first board (the list itself) rather than the edit's card image. */
  boardCards?: boolean;
};

const allHubs: Hub[] = [
  {
    // The tick list edits. Each one is still an ordinary edit at /edits/<slug>
    // and shows on /edits too: this page only gathers them up.
    slug: "checklists",
    name: "Checklists",
    searchTitle: "Printable baby checklists UK, every piece priced",
    description:
      "Tick lists for the big moments with little ones. Pick the pieces you like, take off what you already have and see the exact total. Every piece linked.",
    intro:
      "These are the lists I'd want handed to me. Everything on them is linked and added up. Pick the one you like of each, take off anything you've already got, then get the free printable of your own list or send it to whoever keeps asking what to buy.",
    editSlugs: ["starting-nursery", "newborn-essentials", "hospital-bag"],
    // Lists for all year round stay at the top; seasonal ones go below. nursery-essentials isn't
    // live yet: when it is, add it to editSlugs too.
    topSlugs: ["newborn-essentials", "nursery-essentials"],
    noun: "checklist",
    mainMenu: true,
    boardCards: true,
  },
  {
    slug: "nursery",
    name: "Nursery",
    searchTitle: "Nursery ideas: whole rooms styled and priced",
    description:
      "Nursery ideas from The Arch: whole rooms in one theme, from the cot to the garland, with the exact total for each room. Plus storage and the baby kit we used with our two boys.",
    intro:
      "When I was setting up our nursery I could only ever find the cot on its own, never the whole room. So that's what I put together here: the furniture and everything that goes with it, in one theme, with the total for the lot.",
    editSlugs: ["newborn-essentials", "big-toy-storage", "toy-storage", "dream-nursery", "storage-edit", "tried-and-loved"],
  },
  {
    slug: "baby",
    name: "Baby",
    searchTitle: "Baby outfits and gift ideas, every piece priced",
    description:
      "Baby outfits and gift ideas from high street shops: pramsuits, first Christmas outfits, baby Halloween and gifts by budget. Every piece linked, every look priced up.",
    intro:
      "Everything I've styled for babies, from pramsuits to first Christmas outfits and gifts. Each look is put together from high street shops, with every piece linked and the whole thing priced up.",
    editSlugs: [
      "first-wardrobe",
      "newborn-essentials",
      "grow-into-it",
      "top-pick-blue-stripe-pramsuit",
      "little-christmas-wardrobe",
      "babys-first-christmas",
      "christmas-at-ff",
      "christmas-arch-first-christmas",
      "tried-and-loved",
      "stocking-fillers",
      "autumn-winter-little-ones",
      "baby-halloween",
      "pramsuits",
    ],
  },
  {
    slug: "toddler",
    name: "Toddler",
    searchTitle: "Toddler and kids' outfits, styled and priced",
    description:
      "Outfits for toddlers and older kids from the high street: winter coats, puddlesuits, knitwear, party looks and themed outfits. Every piece linked, every look priced up.",
    intro:
      "Outfits for toddlers and older kids, put together the way I dress my two boys: one fun piece, worn with things they'll wear again. Every piece is linked and every look has its total.",
    editSlugs: [
      "cool-kids-outfits",
      "starting-nursery",
      "grow-into-it",
      "christmas-gifts",
      "christmas-at-hm",
      "christmas-arch-berry-christmas",
      "christmas-arch-merry-bright",
      "autumn-winter-little-ones",
      "big-christmas-presents",
      "after-dark",
      "the-knitwear-edit",
      "little-pumpkins",
      "puddles-and-wellies",
      "first-coats",
      "girl-power",
      "the-britpop-edit",
    ],
  },
  {
    slug: "christmas",
    name: "Christmas",
    searchTitle: "Christmas outfits, pyjamas and gifts for kids",
    description:
      "Christmas for babies and kids: outfits, matching family pyjamas, Christmas Eve boxes, advent calendars, stocking fillers and gifts. Every piece linked and priced up.",
    intro:
      "All my Christmas edits in one place: outfits, matching pyjamas, Christmas Eve boxes, advent calendars, stocking fillers and gifts. Every piece is linked, with the total for each look.",
    editSlugs: [
      "little-christmas-wardrobe",
      "babys-first-christmas",
      "matching-grinch-pjs",
      "christmas-gifts",
      "christmas-at-ff",
      "christmas-at-hm",
      "christmas-arch-eve-box",
      "christmas-arch-first-christmas",
      "christmas-arch-matching-pjs",
      "christmas-arch-countdown",
      "christmas-arch-traditions",
      "christmas-arch-berry-christmas",
      "christmas-arch-merry-bright",
      "stocking-fillers",
      "little-christmas-presents",
      "big-christmas-presents",
    ],
  },
  {
    slug: "halloween",
    name: "Halloween",
    searchTitle: "Halloween costumes and outfits for babies and kids",
    description:
      "Halloween for babies and kids: costumes, pumpkin prints, baby's first Halloween and warm layers for bonfire night. Every piece linked and priced up.",
    intro:
      "Halloween for babies and kids, from costumes to pumpkin prints they can keep wearing after the 31st, plus what I'd put them in for bonfire night. Every piece is linked and priced.",
    editSlugs: ["halloween-costumes", "halloween-at-next", "little-pumpkins", "baby-halloween", "after-dark"],
  },
];

/** The pages with at least one live edit on them. Use this, not `allHubs`. */
export const hubs: Hub[] = allHubs.filter((h) =>
  publishedEdits.some((e) => !e.draft && h.editSlugs.includes(e.slug))
);

export function getHub(slug: string): Hub | undefined {
  return hubs.find((h) => h.slug === slug);
}
