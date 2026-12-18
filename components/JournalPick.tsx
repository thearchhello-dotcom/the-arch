import { site } from "@/lib/site";
import { popFor } from "@/lib/pops";
import { affiliateHref, canShowImage } from "@/lib/affiliate";
import type { Product } from "@/lib/types";
import GarmentIcon from "./GarmentIcon";
import { Doodle } from "./Doodles";

/**
 * One pick in a Journal post: a white card with the photo on the left (on top
 * on a phone), then the brand, name, price and a button to the shop.
 *
 * The photograph is the shop's own, shown only for a shop that has approved The
 * Arch and only from the address stored on the piece, exactly as on the shop
 * page. Any piece without one falls back to the garment icon.
 */
export default function JournalPick({
  product,
  index = 0,
  source,
}: {
  product: Product;
  index?: number;
  /** Which page this pick is on, for the Awin clickref and the click event. */
  source?: string;
}) {
  const href = affiliateHref(product, source);
  const price = product.onSale && product.salePrice ? product.salePrice : product.price;
  const onSale = Boolean(product.onSale && product.salePrice);
  const showImage = site.showProductImages && canShowImage(product.retailer) && product.imageUrl;
  // The name often starts with the brand; the brand is shown above it, so don't say it twice.
  const name = product.brand && product.name.startsWith(product.brand)
    ? product.name.slice(product.brand.length).replace(/^[\s:,-]+/, "")
    : product.name;

  // Cards sit a hair off square, alternately, like pictures stuck into a scrapbook,
  // each with a little pen doodle on a corner.
  const tilt = index % 2 === 0 ? -0.7 : 0.7;
  const corner = (["star", "heart", "sparkle", "moon"] as const)[index % 4];
  const cornerColour = (["gold", "terracotta", "sky", "sage"] as const)[index % 4];

  return (
    <div
      className="relative my-7 max-w-2xl rounded-[24px] bg-white border-2 border-dashed border-taupe/45 p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-6 sm:items-center shadow-[0_14px_34px_-26px_rgba(74,55,42,0.45)]"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <Doodle kind={corner} colour={cornerColour} size={34} rotate={tilt * 14} filled className="absolute -top-3.5 -right-2" />
      <div
        className={`aspect-square w-full sm:w-[210px] shrink-0 rounded-2xl overflow-hidden flex items-center justify-center ${
          showImage ? "bg-white" : popFor(product.id)
        }`}
      >
        {showImage ? (
          // The shop's own photograph, loaded from where the shop hosts it (see ProductCard).
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain"
          />
        ) : (
          <GarmentIcon type={product.type} color="#4A372A" size={56} />
        )}
      </div>
      <div className="flex flex-col gap-2.5 flex-1 min-w-0">
        {product.brand && (
          <span className="font-hand text-xl leading-none text-terracotta">{product.brand}</span>
        )}
        <h3 className="font-display text-xl font-semibold leading-snug text-ink">{name}</h3>
        <p className="flex items-center gap-2.5 flex-wrap">
          <span
            className={`rounded-pill px-3.5 py-1 text-sm font-bold text-ink ${onSale ? "bg-[#F2A7B8]" : "bg-gold"}`}
          >
            &pound;{price.toFixed(2)}
            {product.priceTo && product.priceTo > price ? ` – £${product.priceTo.toFixed(2)}` : null}
          </span>
          {onSale && (
            <>
              <span className="text-sm text-ink-faint line-through">&pound;{product.price.toFixed(2)}</span>
              <span className="rounded-pill bg-ink px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-cream">
                Sale
              </span>
            </>
          )}
        </p>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="sponsored nofollow noopener"
            data-aff-retailer={product.retailer}
            data-aff-product={product.id}
            data-aff-source={source}
            className="mt-1 self-start rounded-pill bg-terracotta px-6 py-3 font-display text-sm font-semibold text-card transition-colors hover:bg-ink"
          >
            Shop at {product.retailer} <span aria-hidden="true">&rarr;</span>
            <span className="sr-only"> (affiliate link, opens in a new tab)</span>
          </a>
        ) : (
          <span className="mt-1 self-start rounded-pill bg-taupe/25 px-6 py-3 font-display text-sm font-semibold text-ink-faint">
            Shop at {product.retailer}
          </span>
        )}
      </div>
    </div>
  );
}
