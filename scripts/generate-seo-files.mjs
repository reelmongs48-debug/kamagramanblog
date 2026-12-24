import fs from "fs";
import path from "path";
import {
  DEFAULT_CANONICAL_ORIGIN,
  buildRobotsTxt,
  buildRssXml,
  buildSitemapXml,
  getSitemapEntries,
} from "../src/lib/seo.ts";

function resolveBuildOrigin() {
  const candidates = [
    process.env.SITE_URL,
    process.env.CANONICAL_DOMAIN,
  ];
  for (const raw of candidates) {
    if (!raw || raw === "MY_APP_URL") continue;
    try {
      const parsed = new URL(raw.trim());
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        return parsed.origin;
      }
    } catch {
      // ignore invalid URL
    }
  }
  return DEFAULT_CANONICAL_ORIGIN;
}

const origin = resolveBuildOrigin();
const publicDir = path.resolve(process.cwd(), "public");
fs.mkdirSync(publicDir, { recursive: true });

const sitemapXml = buildSitemapXml(origin);
const robotsTxt = buildRobotsTxt(origin);
const rssXml = buildRssXml(origin);

fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf8");
fs.writeFileSync(path.join(publicDir, "robots.txt"), robotsTxt, "utf8");
fs.writeFileSync(path.join(publicDir, "rss.xml"), rssXml, "utf8");
fs.writeFileSync(path.join(publicDir, "feed.xml"), rssXml, "utf8");

console.log(
  `[SEO] Generated public/sitemap.xml (${getSitemapEntries(origin).length} URLs), robots.txt, rss.xml, feed.xml for ${origin}`
);
