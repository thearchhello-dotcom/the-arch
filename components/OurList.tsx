"use client";

import { useEffect, useRef, useState } from "react";
import AffiliateLink from "@/components/AffiliateLink";
import DisclosureNote from "@/components/DisclosureNote";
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

const pounds = (n: number) => `£${n.toFixed(2)}`;

export default function OurList({
  pieces,
  title,
  url,
  slug,
  offer,
}: {
  pieces: ListPiece[];
  title: string;
  /** The edit's full address. */
  url: string;
  slug: string;
  offer?: string;
}) {
  const [wanted, setWanted] = useState<string[]>(() => pieces.map((p) => p.key));
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const box = useRef<HTMLElement>(null);

  useEffect(() => {
    setCanShare(typeof navigator.share === "function");
    const read = () => {
      const m = /^#(list|my)=([a-z0-9.]*)$/.exec(window.location.hash);
      if (!m) return;
      const known = new Set(pieces.map((p) => p.key));
      const keys = m[2].split(".").filter((k) => known.has(k));
      // A sent list whose pieces have all since left the edit is no use to
      // anyone, so the page simply opens as normal.
      if (m[1] === "list" && keys.length === 0) return;
      setWanted(keys);
      setSent(m[1] === "list");
      if (m[1] === "list") requestAnimationFrame(() => box.current?.scrollIntoView());
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [pieces]);

  const mine = pieces.filter((p) => wanted.includes(p.key));
  const total = mine.reduce((s, p) => s + p.price, 0);
  const money = `${mine.some((p) => p.sized) ? "from " : ""}${pounds(total)}`;
  const count = `${mine.length} piece${mine.length === 1 ? "" : "s"}`;
  const shown = sent ? mine : pieces;
  const groups = [...new Set(shown.map((p) => p.group))];

  const listHash = `#list=${mine.map((p) => p.key).join(".")}`;
  const message = `Here's what we still need from ${title}: ${count}, ${money} all in.`;
  const linkFor = (whatsapp: boolean) => (whatsapp ? socialUrl(url, "whatsapp", "list") : url) + listHash;

  function save(keys: string[]) {
    setWanted(keys);
    const { pathname, search } = window.location;
    const hash = keys.length === pieces.length ? "" : `#my=${keys.join(".")}`;
    window.history.replaceState(null, "", pathname + search + hash);
  }

  function toggle(key: string) {
    save(pieces.map((p) => p.key).filter((k) => (k === key ? !wanted.includes(k) : wanted.includes(k))));
  }

  const track = (method: string) =>
    window.gtag?.("event", "share", { method, content_type: "list", item_id: slug });

  async function copy() {
    track("copy_link");
    try {
      await navigator.clipboard.writeText(`${message} ${linkFor(false)}`);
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
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
          {sent ? "Here's what they still need" : "Make it your list"}
        </h2>
        <p className="mt-2 text-ink-soft leading-relaxed">
          {sent
            ? "Someone has sent you their list. Tap a piece to buy it from the shop, then let them know which one you've got, because this page can't tell."
            : "Already got some of it? Untick those, then send the rest to whoever keeps asking what to buy."}
        </p>
        {/* A sent list opens here, below the page's own note on links, so the
            note has to come with it: it must be seen before the first link. */}
        {sent && <DisclosureNote compact className="mt-3" />}

        {groups.map((group) => (
          <div key={group} className="mt-5">
            <h3 className="font-body font-bold text-xs tracking-widest uppercase text-ink-soft">{group}</h3>
            <ul className="mt-2 rounded-[20px] bg-card divide-y divide-line">
              {shown.filter((p) => p.group === group).map((p) => {
                const on = wanted.includes(p.key);
                const details = (
                  <>
                    {p.image && (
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
                      <span className={`block text-[15px] leading-snug font-semibold ${on ? "text-ink" : "text-ink-soft line-through"}`}>
                        {p.name}
                      </span>
                      <span className="block mt-0.5 text-sm text-ink-soft">
                        {p.sized ? "from " : ""}
                        {pounds(p.price)} &middot; {p.retailer}
                      </span>
                    </span>
                  </>
                );
                return (
                  <li key={p.key} className="flex items-center gap-3 px-3.5 py-3 sm:px-5">
                    {sent ? (
                      <div className="flex flex-1 min-w-0 items-center gap-3">{details}</div>
                    ) : (
                      <label className="flex flex-1 min-w-0 items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => toggle(p.key)}
                          className="w-6 h-6 shrink-0 accent-terracotta"
                        />
                        {details}
                      </label>
                    )}
                    {sent && (
                      <AffiliateLink
                        href={p.href}
                        retailer={p.retailer}
                        productId={p.id}
                        source={`list-${slug}`}
                        className="shrink-0 px-5"
                      >
                        Shop<span className="sr-only"> {p.name} at {p.retailer}</span>
                      </AffiliateLink>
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
              {mine.length === 0 ? "All done" : sent ? "The whole list" : "Still to get"}
            </span>
            <span className="text-sm opacity-80">{mine.length === 0 ? "You've got the lot" : count}</span>
          </span>
          <span className="font-display text-3xl font-semibold">{money}</span>
        </div>

        {sent ? (
          <>
            {offer && <p className="mt-4 text-sm leading-relaxed text-ink">{offer}</p>}
            <button
              type="button"
              onClick={() => {
                setSent(false);
                save(pieces.map((p) => p.key));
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
                href={`https://wa.me/?text=${encodeURIComponent(`${message} ${linkFor(true)}`)}`}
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
      </div>
    </section>
  );
}
