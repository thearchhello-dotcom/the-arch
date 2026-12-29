import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Prose from "@/components/Prose";
import { publishedEdits } from "@/data/edits";
import { getProduct } from "@/data/products";
import { CODES } from "@/lib/discounts";
import { deliveryCheckedAt, freeDelivery } from "@/lib/delivery";
import { JsonLd, collectionPage } from "@/lib/structuredData";

/**
 * /codes: every discount code a shop has given Gemma, and the free delivery
 * amounts at the shops that pay.
 *
 * Only codes a shop issued to The Arch go here (lib/discounts.ts). Awin
 * programmes decline sales from codes they didn't supply (Mamas & Papas'
 * terms say so outright), so a public code found elsewhere never goes on.
 *
 * Kept out of search and the sitemap until `codesLive` is true (Gemma's go).
 */
const codesLive = false;

const TITLE = "Mabel & Fox discount code and baby shop offers";
const DESCRIPTION =
  "The discount codes the shops have given The Arch, with their rules in full, and the free delivery amounts at the baby shops I link to.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | The Arch` },
  description: DESCRIPTION,
  alternates: { canonical: "/codes" },
  robots: codesLive ? undefined : { index: false, follow: false },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
};

export default function CodesPage() {
  const shops = Object.entries(CODES);
  const editsWith = (shop: string) =>
    publishedEdits.filter((e) => {
      const pieces = e.looks.flatMap((l) => l.productIds.map(getProduct));
      return pieces.some((p) => p?.retailer === shop && !p.onSale);
    });

  return (
    <>
      <Header />
      <JsonLd data={collectionPage({ path: "/codes", name: TITLE, description: DESCRIPTION })} />
      <Prose
        eyebrow="Codes and offers"
        title="Codes from the shops I link to"
        intro="Every code here was given to me by the shop for you to use, so it works. I add one whenever a shop sends me a new one."
      >
        {shops.map(([shop, c]) => {
          const list = editsWith(shop);
          return (
            <div key={shop}>
              <h2>{shop}: {c!.saving} with {c!.code}</h2>
              <p className="not-prose">
                <span className="inline-block font-display text-2xl font-semibold tracking-widest px-5 py-2 rounded-pill bg-pop-sun text-ink">
                  {c!.code}
                </span>
              </p>
              <ul>
                {c!.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <p>Confirmed by {shop} on {c!.confirmed}. Type it in at the checkout.</p>
              {list.length > 0 && (
                <>
                  <p>The edits with full-price {shop} pieces, where the code can go towards your basket:</p>
                  <ul>
                    {list.map((e) => (
                      <li key={e.slug}>
                        <Link href={`/edits/${e.slug}`}>{e.title}</Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          );
        })}

        <h2>Free delivery</h2>
        <p>What you need to spend at each shop for free delivery, as shown on their sites on {deliveryCheckedAt}:</p>
        <ul>
          {Object.entries(freeDelivery).map(([shop, d]) => (
            <li key={shop}>
              <strong>{shop}:</strong> over £{d.over}
              {d.note ? `, ${d.note}` : ""}
            </li>
          ))}
        </ul>
        <p>
          Every edit shows its pieces shop by shop, with how much more you&apos;d need for free delivery, so you can
          see it before you start.
        </p>

        <h2>Why there aren&apos;t more</h2>
        <p>
          I only put up a code the shop has given me. Codes found elsewhere often don&apos;t work, or
          the shop doesn&apos;t allow them to be shared, and I&apos;d rather you didn&apos;t find that out at the
          checkout.
        </p>
      </Prose>
      <Footer />
    </>
  );
}
