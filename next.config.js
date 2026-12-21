// Every edit used to end in "-26". The year came out of the addresses on
// 21 December 2026, so one page can come back each year and keep the ranking
// it has built instead of starting again. The old names, without the "-26",
// are in data/formerly-dated-slugs.json. Each old address (and its /pin
// picture) is sent on permanently to the new one, so pins and links already
// shared keep working. New edits never get a year in their slug, so the list
// never grows.
const formerlyDated = require("./data/formerly-dated-slugs.json");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Placeholder — once retailer affiliate feeds are wired in (see the build brief),
    // add each retailer's image CDN hostname here so next/image can optimise their photos.
    remotePatterns: [],
    // 60 is used only for the home page's first picture, so it arrives sooner
    // on a phone signal; everything else stays at the default 75.
    qualities: [60, 75],
  },

  // Old addresses of pages that were renamed, sent on permanently so links
  // already shared keep working.
  async redirects() {
    return [
      { source: "/edits/top-pick-pramsuit-26", destination: "/edits/top-pick-blue-stripe-pramsuit", permanent: true },
      // Two rules each, so the page itself lands in one hop with no trailing
      // slash, and its /pin picture still follows.
      ...formerlyDated.flatMap((slug) => [
        { source: `/edits/${slug}-26`, destination: `/edits/${slug}`, permanent: true },
        { source: `/edits/${slug}-26/:rest+`, destination: `/edits/${slug}/:rest+`, permanent: true },
      ]),
    ];
  },

  // Standard protective headers on every response. None of them changes how
  // the site looks or behaves; they stop other sites framing it, stop browsers
  // guessing file types, keep full URLs out of the Referer sent to retailers,
  // and tell browsers to use https only. Search engines read them as a sign of
  // a maintained site. The Strict-Transport-Security line is safe here because
  // Vercel already serves everything over https and redirects http with a 308.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
