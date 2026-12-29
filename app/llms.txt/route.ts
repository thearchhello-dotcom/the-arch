import { shownListMakers } from "@/data/listMakers";
import { publishedEdits } from "@/data/edits";
import { publishedPosts } from "@/data/journal";
import { site } from "@/lib/site";

/**
 * /llms.txt: a plain summary of the site for AI assistants, in the format
 * proposed at llmstxt.org. Cheap and harmless rather than a ranking lever (the
 * audit said as much): it simply gives an assistant the right one-line answer
 * to "what is The Arch" and a clean list of every edit.
 *
 * Built at deploy time from the same data as the pages, so it never goes stale
 * and never lists a draft.
 */
export const dynamic = "force-static";

export function GET() {
  const edits = publishedEdits.filter((e) => !e.draft);
  const posts = publishedPosts.filter((p) => !p.draft);

  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.name} (${site.displayDomain}) is a UK children's style site written by ${site.owner} in ${site.location}. Each edit is a complete outfit or a curated selection for babies and children, styled from high street and independent shops, with every piece linked and the whole look priced up in full. ${site.name} holds no stock and earns affiliate commission on some links; no brand pays to appear.`,
    "",
    "Prices are the shops' own on the date shown on each edit. Where a piece is priced by size, or on sale, the page says so.",
    "",
    "## Main pages",
    "",
    `- [All edits](${site.domain}/edits): every edit, with search and filters by age and budget`,
    `- [Shop](${site.domain}/shop): every piece featured in an edit`,
    ...(posts.length ? [`- [Journal](${site.domain}/journal): gift guides and styling notes`] : []),
    ...shownListMakers.filter((m) => !m.draft).map((m) => `- [${m.searchTitle}](${site.domain}/list-maker/${m.slug}): ${m.description}`),
    `- [About](${site.domain}/about): who is behind ${site.name}`,
    `- [How we choose](${site.domain}/how-we-choose): how pieces are picked`,
    `- [Affiliate disclosure](${site.domain}/disclosure)`,
    "",
    "## Edits",
    "",
    ...edits.map(
      (e) => `- [${e.searchTitle ? `${e.title}: ${e.searchTitle}` : e.title}](${site.domain}/edits/${e.slug}): ${e.description}`
    ),
    ...(posts.length
      ? ["", "## Journal", "", ...posts.map((p) => `- [${p.title}](${site.domain}/journal/${p.slug}): ${p.description}`)]
      : []),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
