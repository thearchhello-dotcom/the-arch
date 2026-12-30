/**
 * The list makers at /list-maker/<slug>: a few quick questions, then the parent's
 * own shopping list, filled in from an edit's pieces. The pieces, prices and
 * choices all come from the edit itself (data/edits.ts); this file only says what
 * the questions need to know about them. How the list is put together is in
 * lib/listMaker.ts.
 */

/** Which colour a piece belongs to. "a" (any) goes with everything. */
export type Tone = "n" | "s" | "p" | "a";

export interface MakerThing {
  /** The first id of the choice, or the piece itself when there is no choice. */
  id: string;
  /** What it is called in "what have you already got?" */
  name: string;
  /** One letter per option, in the edit's order. The first three options are
   *  its neutral, sage and pink boards. */
  tones: string;
  /** Which option to start from for neutral, sage and pink, counting from 0, when
   *  it isn't simply the first, second and third: "201". "I don't mind" always
   *  starts from the first, which is Gemma's own pick. */
  start?: string;
}

/** An answer to "Who are we packing for?", with only its own part of the edit. */
export interface MakerPart {
  name: string;
  why: string;
  /** Look labels in the edit. */
  groups: string[];
  budgets: number[];
  /** Bits to tick off on the printed list that the edit doesn't sell. */
  extras: string[];
}

export interface ListMaker {
  slug: string;
  /** The edit whose pieces it uses. */
  edit: string;
  /** Used in "Here's what we still need from ..." and on the printed list. */
  title: string;
  heading: string;
  /** For search results, about 45 characters, and different from the edit's own. */
  searchTitle: string;
  description: string;
  /** On the links to it: "Make my newborn list". */
  button: string;
  intro: string;
  /** A plain paragraph under the intro saying how it works, so search engines
   *  have words to read on a page that is mostly built in the browser. */
  howItWorks?: string;
  budgets: number[];
  /** For a list that comes in parts: asked first, instead of when baby is due.
   *  The one that holds everything goes first. */
  parts?: MakerPart[];
  /** In the order they matter: when a budget won't stretch, things are left off
   *  from the bottom of this list up. Not shown to anyone. */
  things: MakerThing[];
  /** One thing whose starting pick goes by the time of year baby is due. */
  seasonal?: { id: string; name: string; cold: string; mild: string; warm: string };
  /** Hidden from the live site. Delete this line to publish. */
  draft?: boolean;
}

// The tick lists on the hospital bag boards.
const forMum = ["hospital notes", "a long phone charger", "slippers and a dressing gown", "maternity pads", "nipple cream", "big comfy pants", "snacks (lots of them)"];
const forBaby = ["nappies", "cotton wool or wipes", "vests", "socks or booties", "a few spare muslins", "the car seat"];

export const listMakers: ListMaker[] = [
  {
    slug: "newborn",
    edit: "newborn-essentials",
    title: "The Newborn List",
    heading: "Your newborn shopping list",
    searchTitle: "Newborn shopping list to fit your budget",
    description:
      "A free newborn shopping list maker. Answer five quick questions, choose up to £200, £350 or £500, and see your list all added up, in your colours and without what you've already got.",
    howItWorks:
      "How it works: five quick questions (when baby's due, your colours, your budget, what you've already got, and fewer shops or a mix), then your list, all added up. Swap pieces, take things off, press Find me something else for more choices, and send it to family. Your answers aren't sent to me.",
    button: "Make my newborn list",
    intro: "Five quick questions, then I'll put your list together and add it all up.",
    budgets: [200, 350, 500],
    things: [
      { id: "mp-ne-white-cable-knit-moses-basket", name: "Moses basket", tones: "nsp" },
      { id: "mp-ne-moses-basket-mattress", name: "Moses basket mattress", tones: "a" },
      { id: "mp-ne-bear-print-sleepsuit", name: "Sleepsuits", tones: "nspnnp" },
      { id: "mp-ne-white-long-sleeved-bodysuits", name: "Vests", tones: "aaa" },
      { id: "mp-ne-moses-basket-fitted-sheets-cream", name: "Moses basket sheets", tones: "nsn" },
      { id: "mp-ne-large-muslin-squares-duckling", name: "Muslins", tones: "nsp" },
      { id: "ff-ne-bear-roll-top-socks", name: "Socks", tones: "naa" },
      { id: "tt-ne-grobag-swaddle-bag-oatmeal-star", name: "Swaddle bag", tones: "nsp" },
      { id: "mp-ne-angelcare-bath-support-grey", name: "Baby bath or support", tones: "nnnspn" },
      { id: "mf-ne-baby-changing-mat-mr-goose", name: "Changing mat", tones: "nsp" },
      { id: "mp-ne-rocking-moses-basket-stand-white", name: "Moses basket stand", tones: "nnn" },
      { id: "mp-ne-hooded-towel-bear", name: "Hooded towel", tones: "nsnnp" },
      { id: "mf-ne-knitted-blanket-rainbow-bobble", name: "Blanket", tones: "nsp" },
      { id: "mf-ne-washcloths-almond", name: "Washcloths or mitt", tones: "nsp" },
      { id: "mp-ne-luxe-minimalist-backpack-russett", name: "Changing bag", tones: "nsp" },
      { id: "mf-ne-gingham-nappy-caddy-beige", name: "Nappy caddy", tones: "nsp" },
      { id: "mf-ne-travel-changing-mat-goose", name: "Travel changing mat", tones: "nsp" },
      { id: "mp-ne-v-hush-lite-sound-machine", name: "Sound machine", tones: "nnp" },
      { id: "mf-ne-dummies-moonlight-cream", name: "Dummies", tones: "nsp" },
      { id: "mf-ne-goose-cuddle-cloth", name: "First cuddly", tones: "nnp" },
    ],
    seasonal: {
      id: "mp-ne-white-long-sleeved-bodysuits",
      name: "vests",
      cold: "mp-ne-white-long-sleeved-bodysuits",
      mild: "mp-ne-white-short-sleeved-bodysuits",
      warm: "mp-ne-white-sleeveless-bodysuits",
    },
  },
  {
    // Goes live with its edit, never before it: the pieces come from there.
    slug: "hospital-bag",
    edit: "hospital-bag",
    draft: true,
    title: "The Hospital Bag List",
    heading: "Your hospital bag shopping list",
    searchTitle: "Hospital bag shopping list to fit your budget",
    description:
      "A free hospital bag list maker. Say if you're packing for mum, baby or both, choose your colours and a budget, and see your list all added up, without what you've already got.",
    howItWorks:
      "How it works: five quick questions (who you're packing for, your colours, your budget, what you've already got, and fewer shops or a mix), then your list, all added up. Swap pieces, take things off and send it to family. Your answers aren't sent to me. Your hospital or midwife may have a list too, so check that first.",
    button: "Make my hospital bag list",
    intro: "Five quick questions, then I'll put your list together and add it all up.",
    budgets: [150, 200, 250],
    parts: [
      { name: "Mum and baby", why: "Both bags", groups: ["For mum", "For baby"], budgets: [150, 200, 250], extras: [...forMum, ...forBaby] },
      { name: "Just mum", why: "Bags, nightie and bras", groups: ["For mum"], budgets: [75, 100, 125], extras: forMum },
      { name: "Just baby", why: "Tiny clothes and soft bits", groups: ["For baby"], budgets: [50, 75, 100], extras: forBaby },
    ],
    things: [
      { id: "mp-hb-elephant-sleepsuits-3pk", name: "Sleepsuits", tones: "aan", start: "201" },
      { id: "mp-hb-star-nursing-nightgown", name: "Nursing nightie", tones: "a" },
      { id: "mp-hb-lace-nursing-bra-2pk", name: "Nursing bras", tones: "a" },
      { id: "mp-hb-pom-pom-hat-oatmeal", name: "Hat", tones: "nap", start: "002" },
      { id: "mf-hb-maternity-suitcase-matcha", name: "Big bag", tones: "snp", start: "102" },
      { id: "mf-hb-muslin-swaddle-matcha", name: "Muslin", tones: "ssnp", start: "203" },
      { id: "mp-hb-white-cable-cardigan", name: "Cardigan", tones: "anp", start: "102" },
      { id: "mf-hb-knitted-blanket-white", name: "Blanket", tones: "apns", start: "001" },
      { id: "mf-hb-toiletry-bag-matcha", name: "Wash bag", tones: "snp", start: "102" },
      { id: "mf-hb-thermal-bag-matcha", name: "Snack bag", tones: "snp", start: "102" },
      { id: "mp-hb-lip-service-balm", name: "Lip balm", tones: "a" },
      { id: "sb-hb-milestone-cards-bunny", name: "Milestone cards or book", tones: "aaa", start: "000" },
    ],
  },
];

/** Live ones, plus drafts in `npm run dev` and on Vercel previews (behind Gemma's
 *  login). A draft is a 404 on the live site. */
export const shownListMakers = listMakers.filter(
  (m) => !m.draft || process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview"
);
