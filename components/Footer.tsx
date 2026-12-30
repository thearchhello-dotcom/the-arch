import Image from "next/image";
import Link from "next/link";
import { publishedEdits } from "@/data/edits";
import { publishedPosts } from "@/data/journal";
import { site } from "@/lib/site";
import { hubs } from "@/lib/hubs";

const COLUMNS: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: "Browse",
    links: [
      { href: "/shop", label: "Shop" },
      { href: "/edits", label: "All edits" },
      { href: "/codes", label: "Discount codes" },
      { href: "/newborn-cost", label: "What a newborn costs" },
      ...hubs.map((h) => ({ href: `/${h.slug}`, label: h.name })),
      ...(publishedPosts.length ? [{ href: "/journal", label: "The Journal" }] : []),
      { href: `/edits/${publishedEdits[0]?.slug ?? ""}`, label: "Latest edit" },
    ],
  },
  {
    heading: "About",
    links: [
      { href: "/about", label: "About The Arch" },
      { href: "/how-we-choose", label: "How it works" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    heading: "The small print",
    links: [
      { href: "/disclosure", label: "Affiliate disclosure" },
      { href: "/privacy", label: "Privacy & cookies" },
      { href: "/terms", label: "Terms of use" },
    ],
  },
];

const SOCIAL_LINKS: { key: keyof typeof site.socials; label: string }[] = [
  { key: "instagram", label: "Instagram" },
  { key: "tiktok", label: "TikTok" },
  { key: "pinterest", label: "Pinterest" },
];

export default function Footer() {
  return (
    <footer className="px-5 pt-12 pb-10 sm:px-8 sm:pt-14 bg-footer border-t border-line md:px-14">
      <div className="flex flex-wrap gap-12 justify-between mb-12">
        <div className="flex flex-col gap-4 max-w-xs">
          <Image
            src="/logo-the-arch-horizontal-dot.png"
            alt="The Arch"
            width={120}
            height={34}
            className="opacity-85"
          />
          <p className="text-sm leading-relaxed text-ink-soft">
            Styled edits for babies and children &mdash; from the shops parents already use,
            with every piece priced up in full. Written in {site.location}.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.heading} className="flex flex-col gap-3">
            <h2 className="font-body font-bold text-xs tracking-widest uppercase text-ink-faint">
              {col.heading}
            </h2>
            <ul className="flex flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-semibold text-ink hover:text-terracotta transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Where to find The Arch elsewhere. External links, so plain anchors that
            open in a new tab; only the accounts listed in lib/site.ts are shown. */}
        <div className="flex flex-col gap-3">
          <h2 className="font-body font-bold text-xs tracking-widest uppercase text-ink-faint">
            Follow
          </h2>
          <ul className="flex flex-col gap-2.5">
            {SOCIAL_LINKS.filter((l) => site.socials[l.key]).map((l) => (
              <li key={l.key}>
                <a
                  href={site.socials[l.key]}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="text-sm font-semibold text-ink hover:text-terracotta transition-colors"
                >
                  {l.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line pt-6 flex flex-col gap-2">
        <p className="text-xs text-ink-faint leading-relaxed max-w-3xl">
          The Arch is a curated affiliate site &mdash; some links earn us a small commission
          at no extra cost to you, which never affects what we choose.{" "}
          <Link href="/disclosure" className="underline underline-offset-4 hover:text-terracotta">
            Read the disclosure
          </Link>
          . Prices are correct at the time of writing and change often; always check on the
          retailer&apos;s site before buying. Groups such as baby, toddler, girl and boy are a guide to
          who a look is styled for: many pieces come in a wider range of sizes, so check the size
          guide on the shop&apos;s own page.
        </p>
        <p className="text-xs text-ink-faint">
          &copy; {new Date().getFullYear()} {site.name}. Written by {site.owner}.
        </p>
      </div>
    </footer>
  );
}
