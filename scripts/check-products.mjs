#!/usr/bin/env node
/**
 * Price and dead-link check for every product in data/products.ts.
 *
 *   node scripts/check-products.mjs                 every product
 *   node scripts/check-products.mjs "Mabel & Fox"   one shop only
 *
 * (On Gemma's laptop Node is not on PATH: run it as
 *  "C:\Program Files\nodejs\node.exe" scripts/check-products.mjs)
 *
 * What it does: visits each product's own shop page, the plain address in
 * affiliateUrl, and reports
 *   - BROKEN     the page is gone (404, 410) or errors
 *   - MOVED      the shop sent the visitor somewhere else (home page, search,
 *                a category), which is how most shops retire a product
 *   - SOLD OUT   the page says sold out, out of stock or no longer available
 *   - PRICE      the price on the page is not the price stored for the piece
 *   - BLOCKED    the shop refused an automated visit, so check it by hand
 *
 * What it never does: change anything. Exact totals are the whole promise of
 * the site, so a price is only ever corrected by hand after looking at the
 * page (a size priced item or a sale can make the page's figure differ for a
 * good reason). The report is written to reports/product-check-<date>.md and
 * a short summary is printed.
 *
 * Shops differ in how they show prices; where a page carries no machine-
 * readable price the check just says it could not read one.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const only = process.argv[2];

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const TIMEOUT_MS = 20000;
const PER_HOST_GAP_MS = 1500; // be polite: one request per shop every 1.5 seconds
const PARALLEL_HOSTS = 4;

// ---- read the products (one object per line in data/products.ts) ----------
const src = await readFile(path.join(root, "data/products.ts"), "utf8");
const str = (line, key) => line.match(new RegExp(`\\b${key}:\\s*"((?:[^"\\\\]|\\\\.)*)"`))?.[1];
const num = (line, key) => {
  const m = line.match(new RegExp(`\\b${key}:\\s*([0-9.]+)`));
  return m ? Number(m[1]) : undefined;
};
const products = src
  .split("\n")
  .filter((l) => /^\s*\{\s*id:/.test(l))
  .map((l) => ({
    id: str(l, "id"),
    name: str(l, "name"),
    retailer: str(l, "retailer"),
    price: num(l, "price"),
    priceTo: num(l, "priceTo"),
    salePrice: /\bonSale:\s*true/.test(l) ? num(l, "salePrice") : undefined,
    url: str(l, "affiliateUrl"),
  }))
  .filter((p) => p.url && (!only || p.retailer === only));

if (!products.length) {
  console.log(only ? `No products from "${only}" with a link.` : "No products with a link found.");
  process.exit(0);
}

// ---- checking one page ----------------------------------------------------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function pricesOnPage(html) {
  const found = [];
  // JSON-LD offers, the most reliable source where a shop provides it.
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    for (const p of m[1].matchAll(/"(?:price|lowPrice)"\s*:\s*"?([0-9]+(?:\.[0-9]+)?)"?/g)) found.push(Number(p[1]));
  }
  // Open Graph / product meta tags.
  for (const m of html.matchAll(/(?:product:price:amount|og:price:amount|itemprop="price")[^>]*content="([0-9.]+)"/gi)) {
    found.push(Number(m[1]));
  }
  for (const m of html.matchAll(/content="([0-9.]+)"[^>]*(?:product:price:amount|og:price:amount|itemprop="price")/gi)) {
    found.push(Number(m[1]));
  }
  return [...new Set(found.filter((n) => n > 0))];
}

function looksMovedAway(from, to) {
  try {
    const a = new URL(from);
    const b = new URL(to);
    if (a.host.replace(/^www\d?\./, "") !== b.host.replace(/^www\d?\./, "")) return false;
    if (b.pathname === "/" || b.pathname === "") return true;
    if (/search|\/c\/|category|\/shop\/?$|not-?found|404/i.test(b.pathname + b.search)) return true;
    return false;
  } catch {
    return false;
  }
}

async function check(p) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(p.url, {
      redirect: "follow",
      signal: ctrl.signal,
      headers: { "User-Agent": UA, "Accept-Language": "en-GB,en;q=0.9", Accept: "text/html" },
    });
    if (res.status === 404 || res.status === 410) return { status: "BROKEN", note: `page returns ${res.status}` };
    if (res.status === 401 || res.status === 403 || res.status === 429)
      return { status: "BLOCKED", note: `shop refused the check (${res.status})` };
    if (res.status >= 400) return { status: "BROKEN", note: `page returns ${res.status}` };
    if (looksMovedAway(p.url, res.url)) return { status: "MOVED", note: `now goes to ${res.url}` };

    const html = await res.text();
    const text = html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<[^>]+>/g, " ").toLowerCase();
    if (/no longer available|product (is )?unavailable|this item is sold out|currently (out of stock|unavailable)/.test(text))
      return { status: "SOLD OUT", note: "page says it is unavailable" };

    const now = p.salePrice ?? p.price;
    const seen = pricesOnPage(html);
    if (!seen.length) return { status: "OK", note: "page loads; no machine-readable price to compare" };
    const matches = seen.some((n) => Math.abs(n - now) < 0.01 || (p.priceTo && n >= now - 0.01 && n <= p.priceTo + 0.01));
    if (!matches) {
      return {
        status: "PRICE",
        note: `stored £${now.toFixed(2)}${p.priceTo ? `–£${p.priceTo.toFixed(2)}` : ""}${p.salePrice ? " (sale)" : ""}, page shows £${seen
          .slice(0, 4)
          .map((n) => n.toFixed(2))
          .join(" / £")}`,
      };
    }
    return { status: "OK", note: "" };
  } catch (e) {
    const why = e.name === "AbortError" ? "timed out" : e.cause?.code || e.message;
    return { status: "BLOCKED", note: `could not load (${why})` };
  } finally {
    clearTimeout(timer);
  }
}

// ---- run, one queue per shop so no shop is hammered ------------------------
const byHost = new Map();
for (const p of products) {
  const host = new URL(p.url).host;
  if (!byHost.has(host)) byHost.set(host, []);
  byHost.get(host).push(p);
}

const results = [];
let done = 0;
async function runHost(list) {
  for (const p of list) {
    const r = await check(p);
    results.push({ ...p, ...r });
    done++;
    process.stdout.write(`\r${done}/${products.length} checked`);
    await sleep(PER_HOST_GAP_MS);
  }
}
const hosts = [...byHost.values()];
async function worker() {
  while (hosts.length) await runHost(hosts.shift());
}
await Promise.all(Array.from({ length: PARALLEL_HOSTS }, worker));
process.stdout.write("\n");

// ---- report ---------------------------------------------------------------
const order = ["BROKEN", "MOVED", "SOLD OUT", "PRICE", "BLOCKED", "OK"];
const count = Object.fromEntries(order.map((s) => [s, results.filter((r) => r.status === s).length]));
const date = new Date().toISOString().slice(0, 10);
const lines = [
  `# Product check, ${date}`,
  "",
  `${results.length} products checked${only ? ` (${only} only)` : ""}. Nothing was changed: fix prices and links by hand in data/products.ts after looking at each page, then set \`updated\` on any edit whose total changed.`,
  "",
  ...order.map((s) => `- ${s}: ${count[s]}`),
  "",
];
for (const s of order.filter((s) => s !== "OK")) {
  const rows = results.filter((r) => r.status === s);
  if (!rows.length) continue;
  lines.push(`## ${s}`, "", "| Product id | Shop | Note | Link |", "|---|---|---|---|");
  for (const r of rows) lines.push(`| ${r.id} | ${r.retailer} | ${r.note.replace(/\|/g, "/")} | ${r.url} |`);
  lines.push("");
}
await mkdir(path.join(root, "reports"), { recursive: true });
const out = path.join(root, "reports", `product-check-${date}.md`);
await writeFile(out, lines.join("\n"));

console.log(order.map((s) => `${s}: ${count[s]}`).join("  "));
console.log(`Report: ${path.relative(root, out)}`);
