import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Prose from "@/components/Prose";
import AffiliateLink from "@/components/AffiliateLink";
import CopyButton from "@/components/CopyButton";
import DisclosureNote from "@/components/DisclosureNote";
import { publishedEdits } from "@/data/edits";
import { getProduct } from "@/data/products";
import { affiliateHref } from "@/lib/affiliate";
import { CODES } from "@/lib/discounts";
import { currentOffers, offerForPiece } from "@/lib/offers";
import { deliveryCheckedAt, freeDelivery } from "@/lib/delivery";
import { JsonLd, collectionPage } from "@/lib/structuredData";
import type { Retailer } from "@/lib/types";

/**
 * /codes: every discount code a shop has given Gemma, and the free delivery
 * amounts at the shops that pay.
 *
 * Only codes a shop issued to The Arch go here (lib/discounts.ts). Awin
 * programmes decline sales from codes they didn't supply (Mamas & Papas'
 * terms say so outright), so a public code found elsewhere never goes on.
 *
 * Built on each visit, not once at deploy, so a code with an end date goes the
 * moment it ends.
 */

const TITLE = "Mabel & Fox and Momcozy discount codes";
const DESCRIPTION =
  "The discount codes the shops have given The Arch, with their rules in full, and the free delivery amounts at the baby shops I link to.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | The Arch` },
  description: DESCRIPTION,
  alternates: { canonical: "/codes" },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
};

const SHOP_HOME: Partial<Record<Retailer, string>> = {
  "Mabel & Fox": "https://www.mabelandfox.com/",
  Momcozy: "https://uk.momcozy.com/",
};

function Code({ code }: { code: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3 mb-4">
      <span className="font-display text-2xl font-semibold tracking-widest px-5 py-2 rounded-pill bg-pop-sun text-ink">
        {code}
      </span>
      <CopyButton text={code} label="Copy code" />
    </div>
  );
}

function ShopButton({ shop }: { shop: Retailer }) {
  return (
    <div className="mb-5 max-w-xs">
      <AffiliateLink
        href={affiliateHref({ id: "codes", retailer: shop, affiliateUrl: SHOP_HOME[shop] }, "codes")}
        retailer={shop}
        source="codes"
        className="!text-white !no-underline"
      >
        Shop at {shop}
      </AffiliateLink>
    </div>
  );
}

type Piece = NonNullable<ReturnType<typeof getProduct>>;

function EditList({ lead, covers }: { lead: string; covers: (p: Piece) => boolean }) {
  // The pieces in the looks, and on a tick list the ones people can swap in.
  const list = publishedEdits.filter((e) =>
    [...e.looks.flatMap((l) => l.productIds), ...(e.choices ?? []).flatMap((c) => c.ids)]
      .map(getProduct)
      .some((p) => p && covers(p))
  );
  if (list.length === 0) return null;
  return (
    <>
      <p>{lead}</p>
      <ul>
        {list.map((e) => (
          <li key={e.slug}>
            <Link href={`/edits/${e.slug}`}>{e.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default async function CodesPage() {
  await connection();
  const now = new Date();
  const momcozy = currentOffers("Momcozy", now);
  const shops = Object.entries(CODES) as [Retailer, NonNullable<(typeof CODES)[Retailer]>][];

  return (
    <>
      <Header />
      <JsonLd data={collectionPage({ path: "/codes", name: TITLE, description: DESCRIPTION })} />
      <Prose
        eyebrow="Codes and offers"
        title="Codes from the shops I link to"
        intro="Every code here came to me from the shop to share with you. I add one whenever a shop sends me a new one."
      >
        <DisclosureNote noun="page" />

        {shops.map(([shop, c]) => (
          <div key={shop}>
            <h2>{shop}: {c.saving} with {c.code}</h2>
            <Code code={c.code} />
            <ul>
              {c.rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p>Confirmed by {shop} on {c.confirmed}. Type it in at the checkout.</p>
            <ShopButton shop={shop} />
            <EditList
              covers={(p) => p.retailer === shop && !p.onSale}
              lead={`The edits with full-price ${shop} pieces, where the code can go towards your basket:`}
            />
          </div>
        ))}

        {momcozy.length > 0 && (
          <div>
            <h2>Momcozy: codes for baby and mum bits</h2>
            {momcozy.map((o) => (
              <div key={o.code}>
                <h3>{o.saving} with {o.code}</h3>
                <Code code={o.code} />
                <ul>
                  {o.rules.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                  <li>Until {o.until}</li>
                </ul>
              </div>
            ))}
            <p>
              Check the total drops before you pay. Momcozy sometimes put a code of their own next to a piece, so if
              theirs takes more off, use that one.
            </p>
            <ShopButton shop="Momcozy" />
            <EditList
              covers={(p) => Boolean(offerForPiece(p.retailer, p.id, now))}
              lead="The edits with Momcozy pieces a code covers:"
            />
          </div>
        )}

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
