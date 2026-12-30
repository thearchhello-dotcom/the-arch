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
  /** In the order they matter: when a budget won't stretch, things are left off
   *  from the bottom of this list up. Not shown to anyone. */
  things: MakerThing[];
  /** One thing whose starting pick goes by the time of year baby is due. */
  seasonal?: { id: string; name: string; cold: string; mild: string; warm: string };
  /** Hidden from the live site. Delete this line to publish. */
  draft?: boolean;
}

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
];

/** Live ones, plus drafts in `npm run dev` and on Vercel previews (behind Gemma's
 *  login). A draft is a 404 on the live site. */
export const shownListMakers = listMakers.filter(
  (m) => !m.draft || process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview"
);
