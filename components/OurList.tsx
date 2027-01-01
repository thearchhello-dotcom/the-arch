"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import AffiliateLink from "@/components/AffiliateLink";
import PieceCode from "@/components/PieceCode";
import DisclosureNote from "@/components/DisclosureNote";
import PrintMyList from "@/components/PrintMyList";
import { freeDelivery } from "@/lib/delivery";
import { socialUrl } from "@/lib/socialLinks";

/**
 * "Our list": an edit turned into somebody's own shopping list.
 *
 * A parent unticks what they already have, the total follows, and they send
 * what is left to whoever keeps asking what to buy. The person who opens that
 * link sees only those pieces, each with its shop button.
 *
 * There are no accounts and nothing is stored. The list IS the link: the
 * pieces travel after the # as short keys, a part of the address that browsers
 * do not send to the server. While somebody is ticking, the same thing sits in
 * their own address bar (#my=), so a refresh or coming back from a shop keeps
 * their place. A list that arrives from someone else is #list=.
 *
 * Where the edit offers a choice (three wash bags, say), the row shows them all
 * and holds one. Only the one picked counts in the total or goes in the link.
 *
 * If none of those suit, "Find me something else" brings out a few more, chosen and
 * priced in advance like everything else. It never searches the shops.
 *
 * One shop at a time: the shop buttons show only what that shop sells, with its
 * own total and how far off free delivery it is. Where the piece picked comes
 * from somewhere else, that shop's version stands in for it. It is only a look:
 * the full list keeps its own picks unless they press "Swap these in".
 *
 * It cannot know what has been bought, and says so on a list that was sent.
 */
export interface ListPiece {
  key: string;
  id: string;
  name: string;
  retailer: string;
  price: number;
  /** Priced by size, so the total has to say "from". */
  sized: boolean;
  /** Which look it came from, for the small headings. */
  group: string;
  href?: string;
  /** Only passed when the shop's photographs may show. */
  image?: string;
}

/** One thing on the list: a piece, and the others that could take its place. */
export interface ListRow extends ListPiece {
  /** What is being chosen, "The wash bag". Only with `others`. */
  choice?: string;
  others?: ListPiece[];
  /** Picked in advance for "Find me something else": out of sight until asked for. */
  more?: ListPiece[];
  /** An extra: starts off the list, and out of the total, until it is added. */
  optional?: boolean;
}

/** The whole list as it stands, whichever shop is being looked at. */
export interface ListSoFar {
  money: string;
  count: string;
  shops: { name: string; count: number; money: string }[];
}

/** Everything a row could hold, including what hasn't been asked for yet, so that a
 *  sent list always finds its piece. */
const optionsOf = (row: ListRow): ListPiece[] => [row, ...(row.others ?? []), ...(row.more ?? [])];
const MORE_AT_A_TIME = 3;

const pounds = (n: number) => `£${n.toFixed(2)}`;

export default function OurList({
  pieces,
  title,
  url,
  slug,
  offer,
  extras,
  ask,
  printNote,
  forChild,
  top,
  due,
  onStartAgain,
}: {
  pieces: ListRow[];
  title: string;
  /** The edit's full address. */
  url: string;
  slug: string;
  offer?: string;
  /** Set on edits whose list can be printed with a name on (PrintMyList.tsx). */
  extras?: string[];
  /** Questions for the printed list, and a line about what else is on it. */
  ask?: string[];
  printNote?: string;
  /** The list is for a child, not a baby on the way. */
  forChild?: boolean;
  /** Replaces the heading on somebody's own list (ListMaker.tsx). */
  top?: (list: ListSoFar) => ReactNode;
  /** When baby is due, to start the printed list off with. */
  due?: string;
  /** What "Make a list of your own" does on a sent list, when not a fresh list here. */
  onStartAgain?: () => void;
}) {
  // Which rows are ticked, and which option each holds when it isn't the first.
  // Both go by the row's own key, so unticking a row remembers what was picked.
  const [ticked, setTicked] = useState<string[]>(() => pieces.filter((p) => !p.optional).map((p) => p.key));
  const [picks, setPicks] = useState<Record<string, string>>({});
  // What they already have, in their own words. Only asked where the list can be
  // printed, and only sent on if they sign up (PrintMyList.tsx).
  const [got, setGot] = useState<Record<string, string>>({});
  // The keys of the extra options they have asked to see.
  const [found, setFound] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const [shop, setShop] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const box = useRef<HTMLElement>(null);

  useEffect(() => {
    setCanShare(typeof navigator.share === "function");
    const read = () => {
      const m = /^#(list|my)=([a-z0-9.]*)$/.exec(window.location.hash);
      if (!m) return;
      const keys = new Set(m[2].split("."));
      const on: string[] = [];
      const picked: Record<string, string> = {};
      for (const row of pieces) {
        const option = optionsOf(row).find((o) => keys.has(o.key));
        if (!option) continue;
        on.push(row.key);
        picked[row.key] = option.key;
      }
      // A sent list whose pieces have all since left the edit is no use to
      // anyone, so the page simply opens as normal.
      if (m[1] === "list" && on.length === 0) return;
      setTicked(on);
      setPicks(picked);
      setFound((f) => [...f, ...Object.values(picked)]);
      setShop(null);
      setSent(m[1] === "list");
      if (m[1] === "list") requestAnimationFrame(() => box.current?.scrollIntoView());
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [pieces]);

  const chosen = (row: ListRow, from = picks) => optionsOf(row).find((o) => o.key === from[row.key]) ?? row;
  // What a row could be right now: one piece on a sent list, every option on
  // their own, and only the options that shop sells while looking at one shop.
  const hidden = (row: ListRow) =>
    (row.more ?? []).filter((o) => !found.includes(o.key) && o.key !== chosen(row).key && (!shop || o.retailer === shop));
  const could = (row: ListRow) =>
    sent ? [chosen(row)] : optionsOf(row).filter((o) => !row.more?.includes(o) || found.includes(o.key) || o.key === chosen(row).key);
  const inView = (row: ListRow) => could(row).filter((o) => !shop || o.retailer === shop);
  const current = (row: ListRow) => {
    const p = chosen(row);
    return shop && p.retailer !== shop ? (inView(row)[0] ?? p) : p;
  };
  const onList = pieces.filter((p) => ticked.includes(p.key));
  const visible = pieces.filter((row) => inView(row).length > 0);
  const rows = visible.filter((p) => ticked.includes(p.key));
  const mine = rows.map(current);
  const shops = [...new Set(pieces.flatMap((row) => could(row).map((o) => o.retailer)))]
    .map((name) => ({ name, count: onList.filter((row) => could(row).some((o) => o.retailer === name)).length }))
    .filter((s) => s.count > 0 || s.name === shop)
    .sort((a, b) => b.count - a.count);
  const elsewhere = onList.length - rows.length;
  const swaps = rows.some((row) => current(row).key !== chosen(row).key);
  const total = mine.reduce((s, p) => s + p.price, 0);
  const delivery = shop ? freeDelivery[shop] : undefined;
  const money = `${mine.some((p) => p.sized) ? "from " : ""}${pounds(total)}`;
  const count = `${mine.length} piece${mine.length === 1 ? "" : "s"}`;
  const whole = onList.map((row) => chosen(row));
  const adds = (list: ListPiece[]) =>
    `${list.some((p) => p.sized) ? "from " : ""}${pounds(list.reduce((s, p) => s + p.price, 0))}`;
  const soFar: ListSoFar = {
    money: adds(whole),
    count: `${whole.length} piece${whole.length === 1 ? "" : "s"}`,
    shops: [...new Set(whole.map((p) => p.retailer))]
      .map((name) => ({ name, list: whole.filter((p) => p.retailer === name) }))
      .sort((a, b) => b.list.length - a.list.length)
      .map(({ name, list }) => ({ name, count: list.length, money: adds(list) })),
  };
  const shown = sent ? rows : visible;
  const groups = [...new Set(shown.map((p) => p.group))];
  const firstExtra = shown.find((p) => p.optional)?.group;

  const listHash = `#list=${mine.map((p) => p.key).join(".")}`;
  const message = `Here's what we still need from ${title}: ${count}${shop ? ` at ${shop}` : ""}, ${money} all in.`;
  const linkFor = (whatsapp: boolean) => (whatsapp ? socialUrl(url, "whatsapp", "list") : url) + listHash;

  function save(on: string[], picked: Record<string, string>) {
    setTicked(on);
    setPicks(picked);
    const { pathname, search } = window.location;
    const keys = pieces.filter((p) => on.includes(p.key)).map((p) => chosen(p, picked).key);
    const start = pieces.filter((p) => !p.optional);
    const untouched = start.length === keys.length && start.every((p, i) => p.key === keys[i]);
    window.history.replaceState(null, "", pathname + search + (untouched ? "" : `#my=${keys.join(".")}`));
  }

  // Which pieces parents pick and take off, counted only for people who accepted
  // analytics cookies. Never what they typed.
  function countIt(event: string, row: ListRow, product: string) {
    try {
      if (localStorage.getItem("ta-cookie-consent") !== "accepted") return;
    } catch {
      return;
    }
    window.gtag?.("event", event, { item_id: slug, list_thing: row.choice ?? row.name, product_id: product });
  }

  function toggle(key: string) {
    const row = pieces.find((p) => p.key === key);
    if (row && ticked.includes(key)) countIt("list_take_off", row, chosen(row).id);
    save(ticked.includes(key) ? ticked.filter((k) => k !== key) : [...ticked, key], picks);
  }

  function pick(row: ListRow, key: string) {
    save(ticked, { ...picks, [row.key]: key });
    countIt("list_pick", row, optionsOf(row).find((o) => o.key === key)?.id ?? row.id);
  }

  function findMore(row: ListRow) {
    setFound([...found, ...hidden(row).slice(0, MORE_AT_A_TIME).map((o) => o.key)]);
    countIt("list_find_more", row, chosen(row).id);
  }

  const track = (method: string) =>
    window.gtag?.("event", "share", { method, content_type: "list", item_id: slug });

  async function copy() {
    track("copy_link");
    try {
      await navigator.clipboard.writeText(`${message}\n\n${linkFor(false)}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard access can be refused; WhatsApp and the share sheet remain.
    }
  }

  async function nativeShare() {
    track("native");
    try {
      await navigator.share({ text: message, url: linkFor(false) });
    } catch {
      // Closing the share sheet counts as an error; nothing to do.
    }
  }

  const quiet =
    "inline-flex items-center font-display text-[15px] font-semibold px-5 py-3 rounded-pill bg-card text-ink border border-line hover:border-terracotta hover:text-terracotta transition-colors";

  return (
    <section id="our-list" ref={box} className="scroll-mt-24 px-5 pt-6 pb-10 sm:px-8 md:px-14">
      <div className="max-w-2xl rounded-[28px] bg-pop-sun/45 p-5 sm:p-8">
        {top && !sent ? (
          top(soFar)
        ) : (
          <>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
              {sent ? "Here's what they still need" : "Make it your list"}
            </h2>
            <p className="mt-2 text-ink-soft leading-relaxed">
              {sent
                ? "Someone has sent you their list. Tap a piece to buy it from the shop, then let them know which one you've got, because this page can't tell."
                : `${pieces.some((p) => p.others?.length) ? "Pick the one you like where there's a choice. " : ""}Already got it, or don't want it? Take it off, then ${extras ? "print what's left for free or " : ""}send ${extras ? "it" : "the rest"} to ${forChild ? "whoever's helping you shop" : "family, or anyone buying a gift for the baby"}.`}
            </p>
          </>
        )}
        {/* A sent list opens here, below the page's own note on links, so the
            note has to come with it: it must be seen before the first link. */}
        {sent && <DisclosureNote compact className="mt-3" />}

        {shops.length > 1 && (
          <div className="mt-5">
            <p className="text-sm text-ink-soft">See one shop at a time, to save on delivery.</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[{ name: null, count: onList.length }, ...shops].map((s) => (
                <button
                  key={s.name ?? "all"}
                  type="button"
                  aria-pressed={shop === s.name}
                  onClick={() => setShop(s.name)}
                  className={`rounded-pill border px-3.5 py-2 text-sm font-semibold transition-colors ${
                    shop === s.name ? "border-ink bg-ink text-cream" : "border-line bg-card text-ink hover:border-terracotta"
                  }`}
                >
                  {s.name ?? "All shops"} <span className="font-normal opacity-75">{s.count}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {groups.map((group) => (
          <div key={group} className="mt-5">
            {!sent && group === firstExtra && (
              <p className="mt-8 mb-4 text-[15px] leading-relaxed text-ink">
                <strong className="font-semibold">Extras.</strong> You might not need these, so they&apos;re not in the
                total until you add them.
              </p>
            )}
            <h3 className="font-body font-bold text-xs tracking-widest uppercase text-ink-soft">{group}</h3>
            <ul className="mt-2 rounded-[20px] bg-card divide-y divide-line">
              {shown.filter((p) => p.group === group).map((row) => {
                const on = ticked.includes(row.key);
                const p = current(row);
                const options = inView(row);
                const choosing = !sent && optionsOf(row).length > 1;
                const tiles = choosing && options.length > 1;
                const details = (
                  <>
                    {p.image && !tiles && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.image}
                        alt=""
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className={`w-14 h-14 shrink-0 rounded-xl bg-white object-contain ${on ? "" : "opacity-40"}`}
                      />
                    )}
                    <span className="min-w-0 flex-1">
                      {choosing && <span className="block text-xs font-bold text-ink-soft">{row.choice}</span>}
                      <span className={`block text-[15px] leading-snug font-semibold ${on ? "text-ink" : row.optional ? "text-ink-soft" : "text-ink-soft line-through"}`}>
                        {p.name}
                      </span>
                      <span className="block mt-0.5 text-sm text-ink-soft">
                        {p.sized ? "from " : ""}
                        {pounds(p.price)}
                        {!shop && <> &middot; {p.retailer}</>}
                      </span>
                      {on && <PieceCode retailer={p.retailer} productId={p.id} />}
                    </span>
                  </>
                );
                return (
                  <li key={row.key} className="px-3.5 py-3 sm:px-5">
                    <div className="flex items-center gap-3">
                      {sent ? (
                        <div className="flex flex-1 min-w-0 items-center gap-3">{details}</div>
                      ) : (
                        <label className="flex flex-1 min-w-0 items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={on}
                            onChange={() => toggle(row.key)}
                            className="w-6 h-6 shrink-0 accent-terracotta"
                          />
                          {details}
                        </label>
                      )}
                      {/* On an edit, a piece without a choice has its button on the tile
                          above. A list maker has no tiles, so every row gets one. */}
                      {(sent || (on && (choosing || shop || top))) && (
                        <AffiliateLink
                          href={p.href}
                          retailer={p.retailer}
                          productId={p.id}
                          source={`list-${slug}`}
                          className={`shrink-0 ${top ? "px-4" : "px-5"}`}
                        >
                          Shop<span className="sr-only"> {p.name} at {p.retailer}</span>
                        </AffiliateLink>
                      )}
                    </div>
                    {/* Off the list means off the screen too: only the way back stays. */}
                    {tiles && on && (
                      <fieldset className="mt-3 pl-9">
                        <legend className="sr-only">{row.choice}: pick one</legend>
                        <div className={`grid gap-2 ${options.length % 3 === 0 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4"}`}>
                          {options.map((o) => (
                            <label key={o.key} className="cursor-pointer">
                              <input
                                type="radio"
                                name={`pick-${row.key}`}
                                checked={p.key === o.key}
                                onChange={() => pick(row, o.key)}
                                className="peer sr-only"
                              />
                              <span className="flex h-full flex-col items-center justify-center rounded-xl border-2 border-line bg-white p-1.5 text-center text-xs text-ink-soft peer-checked:border-terracotta peer-checked:font-bold peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
                                {o.image ? (
                                  <>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={o.image} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-16 w-full object-contain" />
                                    <span className="sr-only">{o.name}</span>
                                  </>
                                ) : (
                                  <span className="leading-tight">{o.name}</span>
                                )}
                                <span className="mt-1">
                                  {o.sized ? "from " : ""}
                                  {pounds(o.price)}
                                </span>
                              </span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                    )}
                    {choosing && on && row.more && (
                      <div aria-live="polite" className="mt-2.5 pl-9">
                        {hidden(row).length > 0 ? (
                          <button
                            type="button"
                            onClick={() => findMore(row)}
                            className="w-full rounded-pill border border-line bg-cream px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-terracotta hover:text-terracotta"
                          >
                            Find me something else
                            <span className="sr-only">: {row.choice}</span>
                          </button>
                        ) : (
                          !shop && <p className="text-sm text-ink-soft">That&apos;s all I&apos;ve found for this one so far.</p>
                        )}
                      </div>
                    )}
                    {choosing && (
                      <button
                        type="button"
                        onClick={() => toggle(row.key)}
                        className="mt-1 ml-9 py-2 text-sm font-semibold text-ink-soft underline underline-offset-4 hover:text-terracotta"
                      >
                        {on ? "Take this off my list" : row.optional ? "Add to my list" : "Put it back"}
                        <span className="sr-only">: {row.choice}</span>
                      </button>
                    )}
                    {!sent && extras && !on && !row.optional && (
                      <label className="mt-1 mb-1 block pl-9 text-sm text-ink-soft">
                        Already got one? What did you go for?
                        <input
                          value={got[row.key] ?? ""}
                          maxLength={40}
                          onChange={(e) => setGot({ ...got, [row.key]: e.target.value })}
                          placeholder="Brand or shop, if you like"
                          className="mt-1.5 w-full rounded-pill border border-line bg-cream px-4 py-2.5 text-base text-ink placeholder:text-ink-faint focus:border-terracotta focus:outline-none"
                        />
                      </label>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <div aria-live="polite" className="mt-5 bg-ink text-card rounded-[22px] px-6 py-4 flex items-center justify-between gap-3">
          <span className="flex flex-col">
            <span className="font-body font-bold text-[11px] tracking-widest uppercase opacity-70">
              {mine.length === 0 ? "All done" : shop ? `At ${shop}` : sent ? "The whole list" : "Still to get"}
            </span>
            <span className="text-sm opacity-80">{mine.length === 0 ? "You've got the lot" : count}</span>
          </span>
          <span className="font-display text-3xl font-semibold">{money}</span>
        </div>
        {shop && (
          <div className="mt-3 text-sm leading-relaxed text-ink">
            {delivery && mine.length > 0 && (
              <p>
                {total >= delivery.over
                  ? `That's enough for free delivery, which starts at £${delivery.over}`
                  : `${pounds(delivery.over - total)} more gets free delivery, which starts at £${delivery.over}`}
                {delivery.note ? ` (${delivery.note}).` : "."}
              </p>
            )}
            {elsewhere > 0 && (
              <p>
                {elsewhere === 1 ? "1 thing" : `${elsewhere} things`} on the list {elsewhere === 1 ? "isn't" : "aren't"} at {shop}.
              </p>
            )}
            {!sent && swaps && (
              <button
                type="button"
                onClick={() => {
                  save(ticked, { ...picks, ...Object.fromEntries(rows.map((row) => [row.key, current(row).key])) });
                  setShop(null);
                }}
                className={`mt-3 ${quiet}`}
              >
                Swap these into my full list
              </button>
            )}
          </div>
        )}

        {sent ? (
          <>
            {offer && <p className="mt-4 text-sm leading-relaxed text-ink">{offer}</p>}
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setShop(null);
                save(pieces.filter((p) => !p.optional).map((p) => p.key), {});
                onStartAgain?.();
              }}
              className={`mt-4 ${quiet}`}
            >
              Make a list of your own
            </button>
          </>
        ) : (
          mine.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${message}\n\n${linkFor(true)}`)}`}
                target="_blank"
                rel="noopener"
                onClick={() => track("whatsapp")}
                className="inline-flex items-center font-display text-[15px] font-semibold px-6 py-3 rounded-pill bg-ink text-cream"
              >
                Send on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <button type="button" onClick={copy} className={quiet} aria-live="polite">
                {copied ? "List copied" : "Copy the list"}
              </button>
              {canShare && (
                <button type="button" onClick={nativeShare} className={quiet}>
                  More&hellip;
                </button>
              )}
            </div>
          )
        )}
        {!sent && extras && onList.length > 0 && (
          <PrintMyList
            note={printNote}
            forChild={forChild}
            wroteIn={pieces.some((p) => !ticked.includes(p.key) && got[p.key]?.trim())}
            list={() => ({
              title,
              due,
              // A list maker leaves things off to fit a budget, which is not the same.
              offTitle: top ? "Not on this list" : undefined,
              date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
              // The whole list, whichever shop is being looked at.
              rows: onList.map((row) => chosen(row)).map(({ group, name, retailer, price, sized }) => ({ group, name, retailer, price, sized })),
              off: pieces.filter((p) => !p.optional && !ticked.includes(p.key) && !got[p.key]?.trim()).map((p) => p.choice ?? p.name),
              got: pieces
                .filter((p) => !ticked.includes(p.key) && got[p.key]?.trim())
                .map((p) => ({ thing: p.choice ?? p.name, what: got[p.key].trim() })),
              extras,
              ask,
              forChild,
            })}
          />
        )}
      </div>
    </section>
  );
}
