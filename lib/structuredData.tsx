import { site } from "@/lib/site";

/**
 * Structured data for the hub pages (/edits, /shop, /gifts, /journal, /about).
 *
 * The edit and Journal pages already describe themselves as Articles. The hubs
 * said nothing, so to a search engine or an AI assistant they were just pages
 * of links. Mark's playbook asks for CollectionPage plus an ItemList on a hub,
 * and AboutPage on About. Each one points back at the Organization, Person and
 * WebSite already declared once in app/layout.tsx, by their @id, rather than
 * repeating them.
 *
 * The lists hold names and addresses only: no prices, no Offers, no ratings.
 * The Arch is not the seller, and marking it up as one is what the playbook
 * warns against.
 */

type Entry = { path: string; name: string };

export function collectionPage({
  path,
  name,
  description,
  entries = [],
}: {
  path: string;
  name: string;
  description: string;
  entries?: Entry[];
}) {
  const url = `${site.domain}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name,
        description,
        inLanguage: "en-GB",
        isPartOf: { "@id": `${site.domain}/#website` },
        publisher: { "@id": `${site.domain}/#organization` },
        ...(entries.length ? { mainEntity: { "@id": `${url}#list` } } : {}),
      },
      ...(entries.length
        ? [
            {
              "@type": "ItemList",
              "@id": `${url}#list`,
              numberOfItems: entries.length,
              itemListElement: entries.map((e, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: e.name,
                url: `${site.domain}${e.path}`,
              })),
            },
          ]
        : []),
      breadcrumb(path, name),
    ],
  };
}

export function aboutPage({ description }: { description: string }) {
  const url = `${site.domain}/about`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${url}#page`,
        url,
        name: `About ${site.name}`,
        description,
        inLanguage: "en-GB",
        isPartOf: { "@id": `${site.domain}/#website` },
        about: { "@id": `${site.domain}/#organization` },
        mainEntity: { "@id": `${site.domain}/#gemma` },
      },
      breadcrumb("/about", "About"),
    ],
  };
}

function breadcrumb(path: string, name: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.domain },
      { "@type": "ListItem", position: 2, name, item: `${site.domain}${path}` },
    ],
  };
}

/** The script tag itself. "<" is escaped so no text in the data can close it early. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
