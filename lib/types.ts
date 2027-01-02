// Mirrors the data model in the technical foundation brief:
// products live once, edits/looks reference them rather than duplicating them.

/** Who or what a product is for. "Nursery" is the one that is not clothing:
 *  prams, cots, changing, feeding, the room itself. Without it every product
 *  had to be a garment for a child of a stated age, which quietly limited the
 *  site to outfits no matter what the copy said. */
export type Category = "Baby" | "Girls" | "Boys" | "Nursery";
export type Retailer =
  | "adidas"
  | "Argos"
  | "Debenhams"
  | "Dunelm"
  | "F&F"
  | "George"
  | "H&M"
  | "M&S"
  | "Mabel & Fox"
  | "My 1st Years"
  | "Matalan"
  | "Mamas & Papas"
  | "MandM Direct"
  | "Momcozy"
  | "Mountain Warehouse"
  | "Next"
  | "John Lewis"
  | "JoJo Maman Bébé"
  | "Rex London"
  | "Scandiborn"
  | "Silver Cross"
  | "Tommee Tippee"
  | "Tutti Bambini"
  | "schuh"
  | "Tu"
  | "Zara";

/** Clothing first, then the non-clothing types — toys, gifts and nursery bits.
 *  Adding these now means expanding beyond outfits later is a data job, not a
 *  rebuild. Each one has an icon in GarmentIcon. */
export type ItemType = "top" | "bottom" | "foot" | "head" | "toy" | "gift" | "nursery";

export interface Product {
  /** The maker or brand when it differs from the shop ("Little Dutch" sold by
   *  Mabel & Fox). Shown above the name on Journal pick cards. */
  brand?: string;
  /** A short factual line about the maker's recommended age, shown on the pin picture
   *  for that piece, for example "Recommended age from 10 months". Only what the
   *  maker says, never our own judgement of suitability. */
  ageNote?: string;
  id: string;
  name: string;
  category: Category;
  retailer: Retailer;
  price: number; // GBP — the lowest price across sizes

  /** Top of the range when a retailer charges more for bigger sizes, which
   *  Next does on most children's shoes and knitwear. Left off when one price
   *  covers every size, which is how M&S and H&M sell. Its presence is what
   *  turns an outfit total into a "from" figure rather than a flat one. */
  priceTo?: number;
  type: ItemType;
  affiliateUrl?: string; // stubbed until affiliate network feeds are wired in
  imageUrl?: string; // stubbed — use the network's product feed image once live
  onSale?: boolean;
  salePrice?: number;
}

export interface EditLook {
  /** Usually a Category ("Girls"), but any short label works — which is what
   *  lets an edit be a gift guide with sections like "Stocking fillers" or
   *  "Under £15" rather than only ever being an outfit. */
  label: Category | string;

  /** Who the outfit is sized for — "2–4 years", "0–6 months", "18m–3y".
   *  One line per outfit rather than per piece, because that's the question a
   *  reader actually has, and it's four short strings per edit rather than
   *  sixteen. Keep it broad: a range survives a piece selling out in one size.
   *  Optional — the outfit just doesn't show a range if it's missing. */
  ages?: string;
  /** Leave out the total strip under this look, for a board where adding the pieces up means nothing. */
  hideTotal?: boolean;

  /** What these pieces are to each other.
   *
   *  "outfit" (the default) — they're worn together, so they get a total.
   *  "shortlist" — they're alternatives to each other, so they get a price
   *  range instead. Three coats aren't an outfit and adding them up would be
   *  a number nobody is ever going to pay. */
  kind?: "outfit" | "shortlist";
  /** What a shortlist asks for: "one" by default, "" for none (the banner says "The range"). */
  choose?: string;

  /** What this look IS, for the line above its total — "outfit" by default,
   *  but "set", "bundle" or "pram kit" for a look that is not clothing. The
   *  total is the site's whole promise, so the word above it has to be true:
   *  "The whole outfit" over a cot and a mobile reads as a mistake. */
  noun?: string;

  /** For a set of pieces that are bought together but worn by different people
   *  (matching family pyjamas): the banner shows "6 pieces · each from £X to £Y"
   *  as well as the total, so a parent sees what one set costs and what the whole
   *  family costs. Use with kind "outfit" and noun "family set". */
  perPiece?: boolean;

  productIds: string[];

  /** Extras a parent may or may not want (feeding things, a baby chair). Left out
   *  of the edit's headline total, and start off the list on "Make it your list". */
  optional?: boolean;

  /** A second total under the main one, for the same look with some pieces
   *  left out: "The room dressed, without the furniture" for a parent who
   *  already has a cot. Worked out from the products, so it stays exact. */
  alsoTotal?: { label: string; leaveOut: string[] };
}

/** The part of the site an edit belongs to.
 *
 *  Outfits and prams are different shopping trips: someone buying a pramsuit
 *  is not browsing for a party dress, and mixing them makes the index read as
 *  a jumble. Optional, defaulting to "outfits", so every edit written before
 *  this existed keeps its place without being touched. */
export type EditSection = "outfits" | "nursery" | "gifts";

export interface Edit {
  slug: string;
  title: string;

  /** What the edit is for, in the words a parent would type into Google or
   *  Pinterest: "Bonfire night outfits for babies and kids". The title is a
   *  brand name ("After Dark") that nobody searches for; this sits beside it.
   *
   *  It becomes the page's title in search results, is shown on the page
   *  directly under the edit's name so the two match (search engines prefer a
   *  title that says what the page visibly says), and leads the Pinterest
   *  wording. Keep it true and specific, and never make two nearly the same —
   *  near-identical pages swapping one word is the pattern Mark's playbook
   *  warns gets a whole site marked down. */
  searchTitle?: string;

  /** The Instagram caption for this edit, written by hand rather than
   *  generated, because Gemma's captions are chatty and in her own voice.
   *  Her rules: accurate to the actual looks, ends with the byline "Styled by
   *  me in Cumbria", no more than five hashtags. Shown in the studio with a
   *  copy button; never on the public site, so emoji are fine here. */
  instagram?: string;

  /** Extra Instagram captions, one per piece, for posting items on their own
   *  as well as the board. Same rules as `instagram`. Shown in the studio. */
  pieceCaptions?: { label: string; caption: string }[];

  /** The TikTok caption, also by hand. Shorter than Instagram, with the hook
   *  in the first line, because TikTok shows so little before "more" and is
   *  searched as much as scrolled. Same byline, five hashtags at most.
   *  `tiktokHook` is the line to put on the video or photo itself. */
  tiktok?: string;
  tiktokHook?: string;

  /** Hand-written Pinterest pins, when the automatic one-pin-per-look copy
   *  isn't right: shop product names read awkwardly, or Gemma wants pins
   *  grouped differently from the looks (one Girls pin covering two costumes).
   *  When present, the studio shows these instead of the generated ones. */
  pins?: { label: string; title: string; description: string; tags: string }[];

  /** A few words from Gemma about individual pieces, keyed by product id, shown
   *  on that piece's tile. Personal to the edit, so it lives here rather than on
   *  the product: the same pram can have a different line in a different edit.
   *
   *  Say what she did, never what the product is. "We used this every night from
   *  about week two" is her experience; "safe", "best", "great for sleep" are
   *  claims about the product, which the site never makes. That matters most for
   *  sleep and safety items: cribs, sound machines, night lights, high chairs. */
  pieceNotes?: Record<string, string>;

  /** Defaults to "outfits" when not set. */
  section?: EditSection;

  /** When the edit went live and when its content last changed, as ISO dates
   *  ("2026-09-23"). These feed the sitemap, the Article structured data and
   *  the line under the title, so all three always agree.
   *
   *  Set them by hand and only when something real changes. The sitemap used
   *  to stamp every page with the build time, which Google learns to ignore —
   *  a date that changes on every deploy says nothing, and Mark's playbook is
   *  right that it is worse than no date at all. The dates for the first ten
   *  edits were recovered from the git history: the first commit in which
   *  each existed without draft: true. */
  published?: string;
  updated?: string;
  season: string;
  palette: string[]; // hex values
  description: string;
  looks: EditLook[];
  /** The finished Canva mood-board image for this edit (export as PNG, drop it
   *  in /public/edits/, point this at it). Undefined until one exists — the
   *  edit page shows a placeholder in that case rather than pretending. */
  boardImage?: string;
  /** Further boards for the same edit (the toddler board of a baby and toddler
   *  edit). Shown beside the first on the page, and available in the studio
   *  as board 2, 3 and so on. */
  moreBoards?: string[];
  /** The picture used on the edit cards (home, the edits list, "more edits"),
   *  when the first board alone would mislead: the baby board of a baby and
   *  toddler edit looks like a baby-only edit. A transparent PNG showing every
   *  board. Falls back to boardImage. */
  cardImage?: string;
  /** The picture for link previews (Facebook, WhatsApp, X) and Google, when the
   *  first board alone would mislead. Opaque, 1200 x 630, every board side by
   *  side. Falls back to boardImage. */
  shareImage?: string;
  /** Adds "Make it your list" (components/OurList.tsx): untick what you've got,
   *  the total follows, send the rest to family. For edits people buy as a set
   *  over time (hospital bag, newborn, nursery), not for a single outfit. */
  ourList?: boolean;
  /** Shows the boards above the pieces on phones too. Tick list edits with
   *  ourList already do this. */
  boardsFirst?: boolean;
  /** With `ourList`: things that come with a choice. `name` is what is being
   *  chosen ("The wash bag"). The first id is the piece in the look, which the
   *  list starts on and the look's total counts; the rest are what could take
   *  its place, and belong in no look. Only the one picked counts in the list. */
  choices?: {
    name: string;
    ids: string[];
    /** Extra pieces behind "Find me something else", shown three at a time and only
     *  when asked for. Not on the boards or in any total until somebody picks one. */
    more?: string[];
  }[];
  /** The headline price is every look added up ("£511.86 all in"), not the least
   *  any one look costs. For an edit that is one basket split into sections.
   *  Looks marked `optional` stay out of it. */
  wholeTotal?: boolean;
  /** With `ourList`: lets people print their list with a name on, for joining the
   *  email list. These are the bits to tick off that the edit doesn't sell. */
  printExtras?: string[];
  /** Questions printed under those, to ask before the first day ("Is there a uniform?"). */
  printAsk?: string[];
  /** One sentence for the sign-up box saying what else is on the printed list. */
  printNote?: string;
  /** The list is for a child, not a baby on the way: changes the wording around it. */
  listForChild?: boolean;
  /** With `ourList`: the list's own sections, for an edit whose looks are alternatives
   *  (three bags to pick from), where ticking off every look would add up all three.
   *  Left out, the list follows the looks. */
  listSections?: { label: string; productIds: string[]; optional?: boolean }[];

  /** A discount or offer worth saying right under the title, such as a code from
   *  the shop. Shown in a highlighted strip. Say the rules plainly, never "up to"
   *  or "everything", and keep it true: it is an affiliate code, so the page's
   *  affiliate note above it already covers that. */
  offer?: string;
  /** A short introduction in Gemma's voice, shown under the description. Gives the page
   *  a few plain sentences that say what it is for, in the words a parent would search,
   *  without claims about the products. */
  intro?: string;
  /** One link under the introduction, to another edit that shares a piece with this one. */
  introLink?: { text: string; href: string };
  /** The board has a gingham border: the Instagram 3:4 picture fills its side bars with
   *  the same gingham instead of cream, so the board runs into the edge. */
  ginghamSides?: "red" | "ecru";

  /** True while an edit is still being built. Drafts are hidden from the live
   *  site — off /edits, out of the sitemap, 404 in production — but ARE
   *  viewable when running `npm run dev`, so you can see your work in progress.
   *  Delete this line to publish. */
  draft?: boolean;

  /** Which week you intend to publish this. Planning note for you only; never
   *  rendered on the site. */
  plannedFor?: string;

  /** One or two sentences in your own voice, shown at the end of the edit above
   *  your signature — why you put this one together, what you'd wear it for,
   *  what made you pick the coat. This is the bit no competitor can copy, and
   *  it's the cheapest thing on the site to write. Optional: the signature only
   *  appears when there's a note. */
  note?: string;
}


/** One block of a Journal post, in reading order. A post is a list of these, so
 *  a gift guide, a styling note or anything else Gemma thinks of is built from
 *  the same three pieces. */
export type JournalBlock =
  | { type: "h2"; text: string }
  /** A smaller heading, for naming one pick inside a section. */
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  /** A short note in handwriting, for an aside or a sign-off. */
  | { type: "note"; text: string }
  /** A grid of pieces from data/products.ts, by id. The tiles are the same ones
   *  the shop uses, so prices, sales and tracked links always agree with it. */
  | { type: "products"; ids: string[]; heading?: string; note?: string; layout?: "cards" | "grid" }
  /** A highlighted box for something readers must not miss, like last order dates. */
  | { type: "callout"; heading?: string; text: string };

export interface JournalPost {
  slug: string;
  title: string;

  /** What sort of post this is, shown above the title: "Gift guide", "Styling
   *  notes", "Nursery planning". Free text on purpose, so a new kind of post
   *  needs no change to the site. */
  kind: string;

  /** Same job as an edit's searchTitle: what the post is for, in the words a
   *  parent would search. Optional; the title is used when it is missing. */
  searchTitle?: string;
  description: string;
  /** A few sentences in Gemma's voice, shown under the description. */
  intro?: string;
  /** Up to six pieces whose photos make the picture at the top of the post
   *  (2 x 2 for four or fewer, 3 x 2 for five or six). */
  heroIds?: string[];
  /** Edit slugs for "You might also like", in order. When missing, the page picks by rule. */
  alsoLikeSlugs?: string[];
  body: JournalBlock[];

  /** ISO dates, set by hand and only when something real changes (see the
   *  Search notes in CLAUDE.md). */
  published?: string;
  updated?: string;

  /** Hidden from the live site while true; visible when running `npm run dev`. */
  draft?: boolean;
  plannedFor?: string;

  /** Captions, written by hand like an edit's. Shown in the Studio. */
  instagram?: string;
  tiktok?: string;
  tiktokHook?: string;
}
