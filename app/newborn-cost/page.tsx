import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Prose from "@/components/Prose";
import { freeDelivery } from "@/lib/delivery";
import { newbornCost } from "@/lib/newbornCost";

/**
 * /newborn-cost: what the Newborn Essentials tick list comes to, from the
 * cheapest version to the dearest. Written for parents, and for journalists
 * and other sites to quote and link to, which is what helps Google trust a
 * new site. Every figure is worked out in lib/newbornCost.ts from the same
 * products as the edit, so they can never disagree.
 *
 * Refreshed each year on this same address (no year in the slug), with the
 * year in the title. LIVE stays false until Gemma has seen it: while false the
 * page is kept out of search and the sitemap.
 */
const LIVE = false;

const YEAR = 2027;
const TITLE = `What a newborn really costs in ${YEAR}`;

const c = newbornCost();
const money = (n: number) =>
  `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const range = (lo: number, hi: number) => (lo === hi ? money(lo) : `${money(lo)} to ${money(hi)}`);
const checkedOn = new Date(c.checked).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const DESCRIPTION = `The 20 newborn essentials priced up at UK baby shops: ${range(c.essentials.low, c.essentials.high)}, or ${range(c.everything.low, c.everything.high)} with feeding, a baby chair and a bedside crib.`;

export const metadata: Metadata = {
  title: { absolute: `${TITLE}: every piece priced | The Arch` },
  description: DESCRIPTION,
  alternates: { canonical: "/newborn-cost" },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article" },
  ...(LIVE ? {} : { robots: { index: false, follow: false } }),
};

export default function NewbornCostPage() {
  const extrasNames = c.groups.filter((g) => g.optional).map((g) => g.label.toLowerCase());
  const notIncluded = c.edit.printExtras ?? [];
  const [topShop, topCount] = c.shops[0];
  const [secondShop, secondCount] = c.shops[1] ?? [];
  const gap = c.biggestGap;

  return (
    <>
      <Header />
      <Prose
        eyebrow={`Newborn costs, ${YEAR}`}
        title={TITLE}
        intro="I priced up every piece on my newborn tick list, from the Moses basket to the muslins, at the UK baby shops I use. Here's what it all comes to, from the cheapest version to the dearest, so you can see where the money goes before you start."
        updated={checkedOn}
      >
        <h2>The short answer</h2>
        <ul>
          <li>
            <strong>The {c.essentials.count} essentials:</strong> {range(c.essentials.low, c.essentials.high)}. My own
            picks come to {money(c.essentials.pick)}.
          </li>
          <li>
            <strong>With the extras</strong> ({extrasNames.join(", ")}): {range(c.everything.low, c.everything.high)} all
            in.
          </li>
          {notIncluded.length > 0 && (
            <li>
              <strong>Not counted:</strong> {notIncluded.join(", ")}. These depend so much on you that one figure
              wouldn&apos;t mean much.
            </li>
          )}
        </ul>

        <h2>Where the money goes</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-left text-ink-soft border-collapse">
            <thead>
              <tr className="border-b border-ink/20">
                <th className="py-2 pr-4 font-semibold text-ink">Part of the list</th>
                <th className="py-2 pr-4 font-semibold text-ink">Cheapest</th>
                <th className="py-2 font-semibold text-ink">Dearest</th>
              </tr>
            </thead>
            <tbody>
              {c.groups.map((g) => (
                <tr key={g.label} className="border-b border-ink/10 align-top">
                  <td className="py-2 pr-4">
                    {g.label}
                    {g.optional ? " (extra)" : ""}
                    <span className="block text-sm text-ink-faint">{g.things.map((t) => t.name).join(", ")}</span>
                  </td>
                  <td className="py-2 pr-4">{money(g.low)}</td>
                  <td className="py-2">{money(g.high)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Three things I noticed</h2>
        <ul>
          <li>
            The {gap.name} makes the biggest difference: {range(gap.low, gap.high)} for the ones I picked. It&apos;s the
            easiest place to save, or to treat yourself.
          </li>
          <li>
            {c.sale.count} of my {c.essentials.count} picks were in the sale when I checked, {money(c.sale.saving)} off
            between them. Sale prices can go back up, so the totals may rise.
          </li>
          <li>
            {topCount} of my {c.essentials.count} picks came from {topShop}
            {secondShop ? ` and ${secondCount} from ${secondShop}` : ""}, so most of it can go in one or two baskets.
            {freeDelivery[topShop] ? ` ${topShop} delivers free over £${freeDelivery[topShop].over}${freeDelivery[topShop].note ? ` (${freeDelivery[topShop].note})` : ""}.` : ""}
          </li>
        </ul>

        <h2>Make it your own list</h2>
        <p>
          Every piece is on <Link href={`/edits/${c.edit.slug}`}>{c.edit.title}</Link>, where you can pick your own
          and the total follows. Or answer five quick questions on the{" "}
          <Link href="/list-maker/newborn">list maker</Link> and it writes one to
          fit your budget.
        </p>

        <h2>How I worked it out</h2>
        <ul>
          <li>Every price is the one on the shop&apos;s own website on {checkedOn}, in pounds, with delivery left out.</li>
          <li>Where a piece was in the sale, I used the sale price. Discount codes aren&apos;t taken off.</li>
          <li>
            For most things on the list I picked between {c.optionCounts.min} and {c.optionCounts.max} options I&apos;d be happy with, and took the
            cheapest and the dearest of those. It isn&apos;t every option in the shops, so you could spend less or a lot
            more.
          </li>
          <li>Bedside cribs are priced with the sheets made for that crib.</li>
        </ul>

        <h2>Quoting these figures</h2>
        <p>
          Journalists and other sites are welcome to use them, with a link back to this page. If you need anything
          else, <Link href="/contact">get in touch</Link>.
        </p>
      </Prose>
      <Footer />
    </>
  );
}
