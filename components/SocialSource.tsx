"use client";

import { useEffect } from "react";
import { sourceCode } from "@/lib/socialLinks";

/**
 * Adds which social a visitor came from to the Awin clickref, so Awin's
 * report says "edit-christmas-gifts-26-ig" for a sale that started on
 * Instagram, not only "edit-christmas-gifts-26".
 *
 * The source is worked out once, on the page the visitor lands on, from the
 * utm_source tag (lib/social.ts adds it to every bio and pin link) or, for
 * older pins and posts without tags, from the address they came from. It is
 * kept in memory only: nothing is stored on the visitor's device, so the
 * cookie banner is not involved. Moving between pages inside the site keeps
 * it, because the site does not reload the page; opening a new tab starts
 * afresh, which only means that click goes untagged.
 *
 * Only Awin links carry a clickref. Mabel & Fox's UpPromote links and plain
 * links to unpaid shops are left exactly as they are.
 */
let source: string | undefined;
let worked = false;

export default function SocialSource() {
  useEffect(() => {
    if (!worked) {
      worked = true;
      source = sourceCode(new URLSearchParams(location.search).get("utm_source"), document.referrer);
    }

    function tag(e: Event) {
      if (!source) return;
      const a = (e.target as Element | null)?.closest?.("a[data-aff-retailer]") as HTMLAnchorElement | null;
      if (!a || !a.href.startsWith("https://www.awin1.com/")) return;
      const url = new URL(a.href);
      const suffix = `-${source}`;
      const ref = url.searchParams.get("clickref") ?? "";
      if (ref.endsWith(suffix)) return;
      // Awin keeps 50 characters, so the page name gives way to the source.
      const base = ref.slice(0, 50 - suffix.length) || "site";
      url.searchParams.set("clickref", `${base}${suffix}`);
      a.href = url.toString();
    }

    // pointerdown and keydown run before the click follows the link, and
    // cover a tap, a mouse, a middle click into a new tab and the Enter key.
    document.addEventListener("pointerdown", tag, true);
    document.addEventListener("keydown", tag, true);
    document.addEventListener("click", tag, true);
    return () => {
      document.removeEventListener("pointerdown", tag, true);
      document.removeEventListener("keydown", tag, true);
      document.removeEventListener("click", tag, true);
    };
  }, []);

  return null;
}
