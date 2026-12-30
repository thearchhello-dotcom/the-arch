import type { Metadata } from "next";
import { Caveat, Fredoka, Karla } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import CookieBanner from "@/components/CookieBanner";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import SocialSource from "@/components/SocialSource";
import { site } from "@/lib/site";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fredoka",
});

// The handwriting for the little notes in the Journal. Not preloaded: it is only
// fetched on a page that actually uses it, so it costs the rest of the site nothing.
const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-caveat",
  preload: false,
  display: "swap",
});

const karla = Karla({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-karla",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  // Proves to Pinterest that thearchedits.co.uk is Gemma's (claimed 30 Dec
  // 2026). Pinterest's auto-publish from /feed.xml needs it. Leave it in.
  other: { "p:domain_verify": "5fe4e6ef29d23358cbf1da51dfd3dcfb" },
  // A relative canonical resolves per route, so every page declares itself the
  // original. Without it, /shop and /shop?category=Baby look like two pages
  // with the same content and Google has to guess which one to rank.
  alternates: {
    canonical: "./",
    // Lets feed readers and Pinterest find /feed.xml from any page.
    types: { "application/rss+xml": [{ url: "/feed.xml", title: "The Arch: new edits" }] },
  },
  title: {
    default: "The Arch — all the little things, under one arch",
    template: "%s — The Arch",
  },
  description:
    "Curated children's clothes, toys, gifts and baby essentials from the shops parents already trust — all in one place.",
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.name,
    title: "The Arch — all the little things, under one arch",
    description:
      "Styled edits for babies and children — from the shops parents already use, with every piece linked and priced up in full.",
    images: ["/logo-the-arch-square-dot.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Arch — all the little things, under one arch",
    description:
      "Styled edits for babies and children — from the shops parents already use, with every piece linked and priced up in full.",
    images: ["/logo-the-arch-square-dot.png"],
  },
  icons: { icon: "/logo-the-arch-square-dot.png", apple: "/logo-the-arch-square-dot.png" },
  // robots.txt is a request; this tag is the instruction search engines
  // actually honour. Both come off when site.isPublic goes true.
  robots: site.isPublic ? undefined : { index: false, follow: false },
};

// Who the site is, stated once for every page.
//
// Three linked entities with stable @ids, so the edit pages can point at them
// rather than repeating them: the organisation (The Arch), the person behind
// it (Gemma, the stylist) and the website. sameAs ties the organisation to its
// real social profiles, which is how search engines and AI assistants tell this
// "The Arch" from the many others — Mark's entity point, and the reason the
// full domain is used alongside the name everywhere.
const sameAs = Object.values(site.socials).filter(Boolean);
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.domain}/#organization`,
      name: site.name,
      alternateName: site.displayDomain,
      url: site.domain,
      logo: `${site.domain}/logo-the-arch-square-dot.png`,
      description:
        "Styled edits for babies and children, from the shops parents already use, with every piece linked and priced up in full.",
      founder: { "@id": `${site.domain}/#gemma` },
      address: { "@type": "PostalAddress", addressRegion: "Cumbria", addressCountry: "GB" },
      email: site.email,
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      "@type": "Person",
      "@id": `${site.domain}/#gemma`,
      name: site.owner,
      jobTitle: "Stylist",
      url: `${site.domain}/about`,
      worksFor: { "@id": `${site.domain}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${site.domain}/#website`,
      name: site.name,
      url: site.domain,
      inLanguage: "en-GB",
      publisher: { "@id": `${site.domain}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${fredoka.variable} ${karla.variable} ${caveat.variable}`}>
      <body className="font-body bg-cream">
        {children}
        <CookieBanner />
        {/* Counts page views. Cookieless and it stores nothing about the
            visitor, so it sits outside the consent banner — there's nothing
            for anyone to consent to. Needs Web Analytics switched on in the
            Vercel dashboard before it records anything. */}
        <Analytics />
        <GoogleAnalytics />
        {/* Adds the social a visitor came from to Awin's clickref. */}
        <SocialSource />
        {/* Skimlinks is switched off. Gemma's application was declined on
            18 September 2026, so the script earned nothing while still loading
            a third party's code on every page for every visitor. Their
            guidance is to wait about three months before reapplying.

            If they approve her later, put it back exactly here:
              <Script id="skimlinks"
                src="https://s.skimresources.com/js/309523X1797878.skimlinks.js"
                strategy="afterInteractive" />
            (and re-add: import Script from "next/script"). Nothing else needs
            to change, because product links stay as the shops' own addresses
            and Skimlinks converts them in the browser. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
