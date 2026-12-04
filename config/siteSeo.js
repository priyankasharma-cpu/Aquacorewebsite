import { phoneRaw } from "../src/data/contact.js";

export default function siteSeo(siteUrl) {
  let home;
  if (siteUrl) {
    try {
      home = new URL(siteUrl.trim());
    } catch {
      throw new Error("SITE_URL must be the public HTTPS homepage URL.");
    }
    if (
      home.protocol !== "https:" ||
      home.username ||
      home.password ||
      home.pathname !== "/" ||
      home.search ||
      home.hash
    ) {
      throw new Error(
        "SITE_URL must be a public HTTPS origin without a path, query, or fragment.",
      );
    }
  }

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AquaCore Services",
    telephone: phoneRaw,
    ...(home && {
      "@id": new URL("#organization", home).href,
      url: home.href,
    }),
  };

  return {
    name: "aquacore-site-seo",
    transformIndexHtml() {
      const tags = [
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: JSON.stringify(organization).replaceAll("<", "\\u003c"),
          injectTo: "head",
        },
      ];

      if (home) {
        tags.push(
          { tag: "link", attrs: { rel: "canonical", href: home.href } },
          { tag: "meta", attrs: { property: "og:url", content: home.href } },
          {
            tag: "meta",
            attrs: {
              property: "og:image",
              content: new URL("/images/hero.png", home).href,
            },
          },
          {
            tag: "meta",
            attrs: {
              property: "og:image:alt",
              content: "AquaCore Services plumbing technician",
            },
          },
        );
      }

      return tags;
    },
    generateBundle() {
      if (!home) return;
      const sitemapUrl = new URL("/sitemap.xml", home).href;
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          `  <url><loc>${home.href}</loc></url>`,
          "</urlset>",
          "",
        ].join("\n"),
      });
    },
  };
}
