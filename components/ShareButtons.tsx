"use client";

import { useEffect, useState } from "react";
import { socialUrl } from "@/lib/socialLinks";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Save, WhatsApp, copy link and (on a phone) the phone's own share sheet.
 *
 * Why these four: Pinterest is where parents plan outfits, so the Save button
 * pins the edit's own 2:3 pin image with the edit's title, landing back on
 * this page. WhatsApp is how UK parents actually pass a link to each other.
 * Copy link covers everything else, and the share sheet appears only on
 * devices that have one (most phones), so a laptop never shows a dead button.
 *
 * Each press is counted in Google Analytics as GA's standard "share" event,
 * with the method, so it is possible to see which of these gets used.
 */
export default function ShareButtons({
  url,
  title,
  pinImage,
  pinDescription,
  id,
  className = "",
}: {
  /** The full address of the page being shared. */
  url: string;
  /** What the message says, and the pin's title: for an edit, its name with
   *  the total ("Easter outfit, £38.50 all in"). */
  title: string;
  /** The pin's description. Must start "Ad: " (lib/pinCopy.ts does this);
   *  without one, the title is used with "Ad: " in front. */
  pinDescription?: string;
  /** Full address of the image Pinterest should pin. */
  pinImage?: string;
  /** The edit or post slug, for the share event. */
  id: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  const track = (method: string) => {
    window.gtag?.("event", "share", { method, content_type: "page", item_id: id });
  };

  // A pin or a WhatsApp message can earn, so the pin carries the "Ad: " label
  // like every other pin, and both links are tagged so a visit from them
  // counts as Pinterest or WhatsApp in Analytics and in Awin's clickref.
  const pinHref =
    "https://www.pinterest.com/pin/create/button/?" +
    new URLSearchParams({
      url: socialUrl(url, "pinterest", "share"),
      description: pinDescription ?? `Ad: ${title}`,
      ...(pinImage ? { media: pinImage } : {}),
    }).toString();
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${title} ${socialUrl(url, "whatsapp", "share")}`)}`;

  async function copy() {
    track("copy_link");
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard access can be refused; the address bar still has the link.
    }
  }

  async function nativeShare() {
    track("native");
    try {
      await navigator.share({ title, url });
    } catch {
      // Closing the share sheet counts as an error; nothing to do.
    }
  }

  const button =
    "inline-flex items-center gap-2 font-display text-sm font-semibold px-4 py-2.5 rounded-pill bg-card text-ink border border-line hover:border-terracotta hover:text-terracotta transition-colors";

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      <span className="font-body font-bold text-xs tracking-widest uppercase text-terracotta mr-1">Share</span>
      <a
        href={pinHref}
        target="_blank"
        rel="noopener"
        onClick={() => track("pinterest")}
        className={button}
      >
        Save to Pinterest
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener"
        onClick={() => track("whatsapp")}
        className={button}
      >
        WhatsApp
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <button type="button" onClick={copy} className={button} aria-live="polite">
        {copied ? "Link copied" : "Copy link"}
      </button>
      {canShare && (
        <button type="button" onClick={nativeShare} className={button}>
          More&hellip;
        </button>
      )}
    </div>
  );
}
