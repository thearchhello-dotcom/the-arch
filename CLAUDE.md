@AGENTS.md

# The Arch — project notes

Read these before changing anything. Gemma runs this site through Claude Code
and does not edit code herself, so explain changes in plain English.

## What the site is

The Arch (thearchedits.co.uk) is a UK children's style site. Gemma styles
complete outfits and curated selections from high street shops, links every
piece and prices the whole thing up. It holds no stock and earns affiliate
commission. The total is the whole point of the site: no competitor publishes
one, so it has to be right, and anything that makes it less exact (a size
priced item, a sale) is said out loud rather than smoothed over.

## Stack and where things live

- Next.js 16 App Router, TypeScript, Tailwind v4, deployed on Vercel from GitHub
  (push to `main` deploys, usually within a minute).
- There is no database and no Supabase. Content is TypeScript:
  - `data/edits.ts` — every edit, newest first. `draft: true` hides one.
  - `data/products.ts` — every product. `price` is the lowest price;
    `priceTo` is the top of a size priced range; `onSale` + `salePrice` for
    sales.
  - `lib/site.ts` — site-wide facts (name, domain, socials). Change a fact
    here once, never in two places.
  - `lib/affiliate.ts` — tracked links and which shops' photos may show.
  - `lib/pinCopy.ts` — Pinterest wording, shown with copy buttons at `/studio`.
  - `lib/editSearch.ts` — the search box on /edits. Everyday words that should
    find each other (jumper/knitwear, shoes/boots) live in its ALSO list; add
    to it when a parent's word doesn't find the right edit.
- Node is at `C:\Program Files\nodejs\` and is not on PATH. Call `npm.cmd`
  and `npx.cmd` by full path.
- Check a change on a local production build (`npm run build` then
  `npx next start -p <port>`) before pushing. Vercel previews sit behind
  Gemma's login, so they can't be used for checking.

## Traffic and tracking (added 18 December 2026)

- Every edit and Journal post has share buttons (Pinterest Save, WhatsApp, copy
  link, the phone's share sheet) in `components/ShareButtons.tsx`. Each press is
  a GA4 `share` event.
- Every shop button carries an Awin `clickref` naming the page it was on
  (`edit-<slug>`, `journal-<slug>`, `shop`), so Awin's reports show which page
  earned a sale, and fires a GA4 `affiliate_click` event (shop, product id,
  page). Pass `source` to `affiliateHref`, `ProductCard` and `JournalPick` on
  any new page that shows products.
- `/feed.xml` lists every published edit and post with its pin image, for
  Pinterest auto-publishing. `/llms.txt` is a plain summary for AI assistants.
  Both build themselves from the data; nothing to update by hand.
- Hub pages (/edits, /shop, /gifts, /journal, /about) carry structured data
  from `lib/structuredData.tsx`. A new hub page should do the same.
- `app/not-found.tsx` is the branded 404.
- `node scripts/check-products.mjs` (or `... "Mabel & Fox"` for one shop)
  visits every product link and writes `reports/product-check-<date>.md`
  listing broken, moved, sold-out and price-changed pieces. It never edits
  anything: prices are corrected by hand, because the totals must be exact.

## Discount codes (/codes)

- `lib/discounts.ts` holds codes with no end date (THEARCH), which also print on pins and
  captions. `lib/offers.ts` holds codes that end: they show on /codes and beside the pieces
  they cover, and go by themselves. Only codes a shop issued to The Arch, and only once
  Gemma has seen them work in a basket. Totals never include a code.

## The Journal (/journal)

Gift guides, and any other kind of post Gemma thinks of. Posts live in
`data/journal.ts`; a post is a list of blocks (`h2`, `p`, and `products` with
ids from `data/products.ts`). `kind` is free text ("Gift guide", "Styling
notes"), so a new sort of post needs no code change. Everything else follows
by itself: `/journal`, `/journal/<slug>`, the sitemap, a Journal link in the
menu and footer (only once a post is live), a "From the Journal" filter in the
shop, and an "In the Journal" line on every piece that appears in a post.
Gemma sends the idea and the pieces; Claude drafts the text for her to read and
correct before it goes live. A post needs `description`, `published` and `updated`
dates set by hand (see Search below), a hand-written `instagram` caption in the
caption style below, and the affiliate note stays above the first link.

## Rules

- British English. No emoji in files, commits or page copy. Plain voice.
- Styling only. Never claim a product was tested, or anything about quality or
  durability. Never write a review.
- Clothes, never children. Product images are laydowns only; no photograph
  of a child, ever.
- A shop's photographs show only once that shop has approved her on an
  affiliate programme. Prefer the Awin feed image (`images2.productserve.com`)
  over the shop's own website.
- Building an edit: Gemma sends the board first for styling feedback, then the
  links, then gets the real totals back for Canva. The prices on a draft board
  are placeholders; never comment on them.
- Every new edit gets an `instagram` caption in data/edits.ts, written by hand
  in Gemma's voice: chatty, accurate to the looks, ending "Styled by me in
  Cumbria", five hashtags at most. It shows in /studio with a copy button.
  A `tiktok` caption (shorter, hook first) and `tiktokHook` (the line for the
  video itself) sit beside it when she wants one.
- Boards must be PNG, never WebP: the social image generator cannot read WebP
  and produces a blank image. Convert with sharp (already installed).
- An edit can carry `pieceNotes`: a few words from Gemma per product, in her
  voice. Keep them to what she did and used, never claims about the product
  (safe, best, good for sleep), especially for cribs, high chairs, sound
  machines and night lights.
- Themed edits use one hero piece per look, styled into a real outfit, never
  head to toe of the theme.

## Search (from Mark's playbook, applied 24 September 2026)

- Every published edit needs a `searchTitle`: what it is for, in the words a
  parent would search ("Bonfire night outfits for babies and kids"). It is the
  search result title, shows under the edit name, and leads the Pinterest pin.
  Keep each one distinct; never two that differ by a single word.
  Keep it to about 45 characters and leave the price out: the page title adds
  the money from the pieces (", £26.50 all in"), and Google cuts a title off at
  about 60 characters.
- No year in a slug (`easter-outfits`, not `easter-outfits-27`). A seasonal edit
  is refreshed on the same address each year so it keeps its ranking. The old
  "-26" addresses redirect from `next.config.js`.
- When an edit is published, set its `published` date. When its content
  changes, set `updated`. These drive the sitemap, the structured data and the
  date under the title. Never set them automatically from the build time.
- After publishing or meaningfully changing an edit, once the deploy is live:
  `node scripts/indexnow-ping.mjs /edits/<slug>` (tells Bing and others).
  In Search Console, use URL Inspection and Request Indexing on the new edit.
- Category pages /nursery, /baby, /toddler, /christmas and /halloween are listed
  in `lib/hubs.ts`. When a new edit goes live, add its slug to every category
  page it belongs on. The home page tiles, phone menu and footer link to them.
- /checklists works the same way, for the tick list edits, and has its own link
  in the main menu. Every new tick list adds its slug there as well as to its
  category pages. It stays an ordinary edit, so it shows on /edits too. The page
  and its links appear by themselves when the first list on it goes live.
  Give a tick list edit `wholeTotal: true` so its card shows the full total.
- The home page has one list maker section (`components/ListMakerBand.tsx`). Each live list
  maker adds its own button there by itself; never add a second section.
- List makers (/list-maker/<slug>, `data/listMakers.ts`) ask a few questions and fill in
  a parent's own list from an edit's pieces. If that edit's pieces or choices change,
  change `things` and `tones` there to match. Answers are never sent or counted.
  One that comes in parts (mum's bag, baby's bag) has `parts`, and asks "Who are we packing
  for?" first. A list maker goes live with its edit, never before it.
  Give each list maker a `howItWorks` line and a searchTitle aimed at budget searches
  ("... to fit your budget"), so it doesn't compete with its edit's "checklist" title.
- "Find me something else" on a tick list brings out extra pieces, three at a time. They
  are `more` on a choice in `data/edits.ts`: ordinary products, picked and priced by hand
  in advance, so they need the same price and stock checks as the rest.
- Never make near duplicate pages that swap one word ("christmas outfit for
  toddler girl" / "...baby boy"). One strong page instead.
- Every edit page links to four others in a rotating ring. Keep it that way;
  a "most similar" module starves most pages of links.
- Mark's full playbook, the AI search playbook and the content quality reset
  are in `docs/seo/` on Gemma's laptop. That folder is gitignored because the
  repository is public and the playbooks are his agency's internal documents.
