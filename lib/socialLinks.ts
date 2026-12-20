import { site } from "@/lib/site";

/**
 * Links from the socials. No product data in here, so the share buttons and
 * SocialSource.tsx can use it without carrying the whole catalogue to phones.
 *
 * Two jobs, both about knowing which social pays:
 *
 *  - socialUrl() adds the standard utm_ tags to a link before it goes on
 *    Instagram, TikTok, Pinterest or WhatsApp. Google Analytics reads them,
 *    so a visit from TikTok's in-app browser shows as TikTok rather than
 *    "direct", which is what it showed before.
 *  - sourceCode() turns that tag (or, failing that, the page the visitor came
 *    from) into a short code that SocialSource.tsx adds to the Awin clickref,
 *    so "edit-christmas-gifts-26-ig" in Awin's report means a sale that
 *    started on Instagram.
 */

export type Social = "instagram" | "tiktok" | "pinterest" | "whatsapp" | "facebook";

/** Short codes, because Awin keeps 50 characters of clickref and the page
 *  name needs most of them. */
export const SOURCE_CODES: Record<Social, string> = {
  instagram: "ig",
  tiktok: "tt",
  pinterest: "pin",
  whatsapp: "wa",
  facebook: "fb",
};

/**
 * A site address tagged for one social. `campaign` says which kind of link it
 * is: "bio" for the profile link, "pin" for a pin, "share" for a reader's
 * share, "feed" for the automatic Pinterest feed. Accepts a path ("/links")
 * or a full address.
 */
export function socialUrl(pathOrUrl: string, source: Social, campaign: string): string {
  const url = new URL(pathOrUrl, site.domain);
  url.searchParams.set("utm_source", source);
  url.searchParams.set("utm_medium", "social");
  url.searchParams.set("utm_campaign", campaign);
  return url.toString();
}

/** The short code for a visit, from its utm_source first, then from the
 *  address it came from. Undefined for anything that isn't a social. */
export function sourceCode(utmSource: string | null, referrer: string): string | undefined {
  const tag = (utmSource ?? "").toLowerCase();
  for (const [name, code] of Object.entries(SOURCE_CODES)) {
    if (tag === name || tag === code) return code;
  }
  let host = "";
  try {
    host = referrer ? new URL(referrer).hostname : "";
  } catch {
    host = "";
  }
  if (/(^|\.)pinterest\./.test(host) || host === "pin.it") return "pin";
  if (/(^|\.)instagram\.com$/.test(host)) return "ig";
  if (/(^|\.)tiktok\.com$/.test(host)) return "tt";
  if (/(^|\.)facebook\.com$/.test(host)) return "fb";
  return undefined;
}

