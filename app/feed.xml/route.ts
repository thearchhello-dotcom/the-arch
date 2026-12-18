import { publishedEdits } from "@/data/edits";
import { publishedPosts } from "@/data/journal";
import { site } from "@/lib/site";

/**
 * /feed.xml: an RSS feed of every published edit and Journal post, newest first.
 *
 * The main reason it exists is Pinterest. Once thearchedits.co.uk is claimed in
 * Gemma's Pinterest business account, Pinterest can read this feed and pin each
 * new edit by itself, using the edit's 2:3 pin image (the same picture the
 * /pin route draws for the studio). Feed readers and some AI tools read it too.
 *
 * Built at deploy time from the same data as the pages, so a draft never
 * appears and nothing has to be added by hand.
 */
export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type Item = { title: string; link: string; description: string; date?: string; image?: string; category: string };

export function GET() {
  const items: Item[] = [
    ...publishedEdits
      .filter((e) => !e.draft)
      .map((e) => ({
        title: e.searchTitle ? `${e.title}: ${e.searchTitle}` : e.title,
        link: `${site.domain}/edits/${e.slug}`,
        description: e.description,
        date: e.published,
        image: `${site.domain}/edits/${e.slug}/pin`,
        category: "Edit",
      })),
    ...publishedPosts
      .filter((p) => !p.draft)
      .map((p) => ({
        title: p.title,
        link: `${site.domain}/journal/${p.slug}`,
        description: p.description,
        date: p.published,
        category: p.kind,
      })),
  ]
    .filter((i) => i.date)
    .sort((a, b) => (b.date! > a.date! ? 1 : b.date! < a.date! ? -1 : 0));

  const newest = items[0]?.date;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
<channel>
<title>${esc(site.name)}</title>
<link>${site.domain}</link>
<atom:link href="${site.domain}/feed.xml" rel="self" type="application/rss+xml" />
<description>${esc("Styled edits for babies and children, from the shops parents already use, with every piece linked and priced up in full.")}</description>
<language>en-gb</language>
${newest ? `<lastBuildDate>${new Date(newest).toUTCString()}</lastBuildDate>` : ""}
${items
  .map(
    (i) => `<item>
<title>${esc(i.title)}</title>
<link>${i.link}</link>
<guid isPermaLink="true">${i.link}</guid>
<description>${esc(i.description)}</description>
<category>${esc(i.category)}</category>
<pubDate>${new Date(i.date!).toUTCString()}</pubDate>
${i.image ? `<enclosure url="${i.image}" length="0" type="image/png" />\n<media:content url="${i.image}" medium="image" type="image/png" />` : ""}
</item>`
  )
  .join("\n")}
</channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
