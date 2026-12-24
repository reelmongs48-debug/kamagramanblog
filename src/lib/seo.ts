import {
  FAQ_ITEMS,
  KAMAGRA_PROMO_IMAGE,
  PURCHASE_URL,
  SITE_DOMAIN,
  SITE_NAME,
  STORY_UNIFIED_LOGO,
} from "../constants/site.ts";
import { mensStories, storyPath, vitalityStories } from "../data/stories.ts";

export const DEFAULT_CANONICAL_ORIGIN = SITE_DOMAIN;

export const MAIN_META_TITLE = "카마그라 정력원 | 남성건강·활력 정보";

export const MAIN_META_DESCRIPTION =
  "카마그라, 정력원, 남성건강 관련 다양한 정보를 제공합니다. 중년 남성의 활력 관리와 건강한 생활 습관, 영양 및 건강정보를 쉽고 정확하게 확인할 수 있는 남성 건강 정보 채널입니다.";

export const MAIN_KEYWORDS =
  "정력원, 중년활력 정력원, 중년남성건강, 중년남성활력, 중년남성기력, 카마그라 오랄젤리, 남성호르몬관리, 스테미너음식";

export const VITALITY_META_TITLE =
  "정력원 활력관리 | 4060 남성 음식·영양제·운동 64선";

export const VITALITY_META_DESCRIPTION =
  "중년 남성의 활력 균형을 돕는 천연 음식, 슈퍼푸드 10선, 영양제 선택 기준, 수면 및 하체 운동 루틴 64편을 주제별로 정리한 중장년 건강 가이드입니다.";

export const NOT_FOUND_TITLE = "페이지를 찾을 수 없습니다 | 중년활력 정력원";
export const NOT_FOUND_DESCRIPTION =
  "요청하신 페이지를 찾을 수 없습니다. 중년활력 정력원 메인 가이드 또는 64편의 활력관리 아카이브로 이동해 주세요.";

export const SITE_LASTMOD = "2026-12-10";
export const MENS_STORY_LASTMOD = "2026-12-08";
export const VITALITY_STORY_LASTMOD = "2026-12-09";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface RouteSeoMeta {
  statusCode: number;
  pathname: string;
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  keywords: string;
  ogType: "website" | "article";
  ogImage: string;
  ogImageAlt: string;
  structuredData: Record<string, unknown>[];
  ssrSnapshotHtml: string;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function buildStoryTitle(title: string, index: number): string {
  return `${title} | 남성공감 ${index + 1}편 - 중년활력 정력원`;
}

function buildStoryDescription(excerpt: string, body: string): string {
  const combined = `${excerpt.trim()} ${body.trim()}`.replace(/\s+/g, " ");
  if (combined.length <= 145) return combined;
  return `${combined.slice(0, 144).trimEnd()}…`;
}

export function normalizePathname(pathname: string): string {
  const withoutQuery = pathname.split("?")[0].split("#")[0];
  if (withoutQuery.length > 1 && withoutQuery.endsWith("/")) {
    return withoutQuery.slice(0, -1);
  }
  return withoutQuery || "/";
}

export function getRouteSeoMeta(
  rawPathname: string,
  origin: string = DEFAULT_CANONICAL_ORIGIN
): RouteSeoMeta {
  const cleanOrigin = origin.replace(/\/+$/, "");
  const pathname = normalizePathname(rawPathname);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${cleanOrigin}/#organization`,
    name: SITE_NAME,
    url: `${cleanOrigin}/`,
    logo: {
      "@type": "ImageObject",
      url: `${cleanOrigin}/favicon.svg`,
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${cleanOrigin}/#website`,
    url: `${cleanOrigin}/`,
    name: SITE_NAME,
    publisher: { "@id": `${cleanOrigin}/#organization` },
    inLanguage: "ko-KR",
  };

  const siteNavSchema = {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    name: ["홈", "제품 안내", "안전 정보", "정보가이드", "남성공감", "활력관리"],
    url: [
      `${cleanOrigin}/`,
      `${cleanOrigin}/#product`,
      `${cleanOrigin}/#safety`,
      `${cleanOrigin}/#guide`,
      `${cleanOrigin}/#mens-story`,
      `${cleanOrigin}/vitality-care`,
    ],
  };

  if (pathname === "/") {
    const canonicalUrl = `${cleanOrigin}/`;
    const ogImage = `${cleanOrigin}${KAMAGRA_PROMO_IMAGE}`;

    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${cleanOrigin}/#article`,
      headline: MAIN_META_TITLE,
      description: MAIN_META_DESCRIPTION,
      image: ogImage,
      author: { "@type": "Organization", name: SITE_NAME },
      publisher: { "@id": `${cleanOrigin}/#organization` },
      mainEntityOfPage: canonicalUrl,
      dateModified: SITE_LASTMOD,
      inLanguage: "ko-KR",
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${cleanOrigin}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    };

    const topStoriesLinks = mensStories
      .slice(0, 8)
      .map(
        (story, idx) =>
          `<li><a href="${escapeHtml(storyPath(idx))}">${escapeHtml(story.title)}</a> — ${escapeHtml(story.excerpt)}</li>`
      )
      .join("");

    const ssrSnapshotHtml = `
      <main data-seo-snapshot="true">
        <header>
          <nav aria-label="주요 메뉴">
            <a href="/">중년활력 정력원</a>
            <a href="/#product">제품 안내</a>
            <a href="/#safety">안전 정보</a>
            <a href="/#guide">정보가이드</a>
            <a href="/#mens-story">남성공감</a>
            <a href="/vitality-care">활력관리 64편</a>
            <a href="${escapeHtml(PURCHASE_URL)}" rel="noopener noreferrer">구매하기</a>
          </nav>
        </header>
        <section>
          <h1>중년남성건강 활력부터, 정력원 정보를 먼저 정확히 확인하세요.</h1>
          <p>${escapeHtml(MAIN_META_DESCRIPTION)}</p>
          <img src="${escapeHtml(KAMAGRA_PROMO_IMAGE)}" alt="정력원 카마그라 오랄젤리 100mg 1주일팩 공식 상품 이미지" />
        </section>
        <section id="mens-story">
          <h2>중년남성활력 고민 · 남성공감 아카이브 93편</h2>
          <ul>${topStoriesLinks}</ul>
          <p><a href="/vitality-care">중장년 활력관리 64편 전체 보기</a></p>
        </section>
      </main>`.trim();

    return {
      statusCode: 200,
      pathname,
      title: MAIN_META_TITLE,
      description: MAIN_META_DESCRIPTION,
      canonicalUrl,
      robots: "index,follow,max-image-preview:large",
      keywords: MAIN_KEYWORDS,
      ogType: "website",
      ogImage,
      ogImageAlt: "정력원 카마그라 오랄젤리 100mg 공식 안내 이미지",
      structuredData: [
        organizationSchema,
        websiteSchema,
        siteNavSchema,
        articleSchema,
        faqSchema,
      ],
      ssrSnapshotHtml,
    };
  }

  if (pathname === "/vitality-care") {
    const canonicalUrl = `${cleanOrigin}/vitality-care`;
    const ogImage = `${cleanOrigin}${STORY_UNIFIED_LOGO}`;

    const collectionSchema = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "중장년 활력관리 64편",
      description: VITALITY_META_DESCRIPTION,
      url: canonicalUrl,
      inLanguage: "ko-KR",
      dateModified: SITE_LASTMOD,
      isPartOf: { "@id": `${cleanOrigin}/#website` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: vitalityStories.length,
        itemListElement: vitalityStories.slice(0, 12).map((story, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: story.title,
          url: `${cleanOrigin}${storyPath(mensStories.indexOf(story))}`,
        })),
      },
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: `${cleanOrigin}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "활력관리",
          item: canonicalUrl,
        },
      ],
    };

    const vitalityFaqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "중년 남성 활력 관리에 좋은 음식은 무엇인가요?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "마늘, 부추, 토마토, 복분자, 장어 등이 대표적입니다. 특히 알리신과 라이코펜 성분은 혈행 개선과 전립선 건강에 도움을 줄 수 있습니다.",
          },
        },
        {
          "@type": "Question",
          name: "4060 남성에게 추천되는 운동 루틴은?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "허벅지와 하체 근육을 강화하는 스쿼트와 혈행 개선을 돕는 유산소 운동(빠른 걷기, 달리기)을 주 3회 이상 병행하는 것이 효과적입니다.",
          },
        },
      ],
    };

    const listItems = vitalityStories
      .slice(0, 15)
      .map((story) => {
        const idx = mensStories.indexOf(story);
        return `<li><a href="${escapeHtml(storyPath(idx))}">${escapeHtml(story.title)}</a> (${escapeHtml(story.category)})</li>`;
      })
      .join("");

    const ssrSnapshotHtml = `
      <main data-seo-snapshot="true">
        <nav aria-label="브레드크럼">
          <a href="/">중년활력 정력원 홈</a> &gt; <span>활력관리</span>
        </nav>
        <h1>중년남성건강 활력은 생활의 균형에서 시작됩니다.</h1>
        <p>${escapeHtml(VITALITY_META_DESCRIPTION)}</p>
        <img src="${escapeHtml(STORY_UNIFIED_LOGO)}" alt="중년활력 정력원 대표 로고" />
        <ul>${listItems}</ul>
      </main>`.trim();

    return {
      statusCode: 200,
      pathname,
      title: VITALITY_META_TITLE,
      description: VITALITY_META_DESCRIPTION,
      canonicalUrl,
      robots: "index,follow,max-image-preview:large",
      keywords: `${MAIN_KEYWORDS}, 중장년 활력관리, 하체 운동`,
      ogType: "website",
      ogImage,
      ogImageAlt: "중년활력 정력원 활력관리 가이드",
      structuredData: [
        organizationSchema,
        websiteSchema,
        collectionSchema,
        breadcrumbSchema,
        vitalityFaqSchema,
      ],
      ssrSnapshotHtml,
    };
  }

  const match = pathname.match(/^\/mens-common-ground\/(\d+)$/);
  if (match) {
    const idNum = Number(match[1]);
    if (Number.isInteger(idNum) && idNum >= 1 && idNum <= mensStories.length) {
      const idx = idNum - 1;
      const story = mensStories[idx];
      const canonicalUrl = `${cleanOrigin}${storyPath(idx)}`;
      const isKamagra = story.category.includes("카마그라");
      const imagePath = isKamagra ? KAMAGRA_PROMO_IMAGE : STORY_UNIFIED_LOGO;
      const ogImage = `${cleanOrigin}${imagePath}`;
      const ogImageAlt = isKamagra
        ? "정력원 카마그라 오랄젤리 100mg 제품 정보"
        : `${story.title} - 중년활력 정력원 대표 로고`;
      const title = buildStoryTitle(story.title, idx);
      const description = buildStoryDescription(story.excerpt, story.body);
      const dateModified =
        idx < 29 ? MENS_STORY_LASTMOD : VITALITY_STORY_LASTMOD;

      const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: story.title,
        description,
        image: ogImage,
        inLanguage: "ko-KR",
        dateModified,
        author: { "@type": "Organization", name: SITE_NAME },
        publisher: { "@id": `${cleanOrigin}/#organization` },
        mainEntityOfPage: canonicalUrl,
        articleSection: story.category,
      };

      const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: `${cleanOrigin}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: idx < 29 ? "남성공감" : "활력관리",
            item: idx < 29 ? `${cleanOrigin}/#mens-story` : `${cleanOrigin}/vitality-care`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: story.title,
            item: canonicalUrl,
          },
        ],
      };

      const relatedLinks = mensStories
        .map((item, itemIdx) => ({ item, itemIdx }))
        .filter(({ itemIdx }) => itemIdx !== idx)
        .slice(0, 3)
        .map(
          ({ item, itemIdx }) =>
            `<li><a href="${escapeHtml(storyPath(itemIdx))}">${escapeHtml(item.title)}</a></li>`
        )
        .join("");

      const ssrSnapshotHtml = `
        <main data-seo-snapshot="true">
          <nav aria-label="브레드크럼">
            <a href="/">홈</a> &gt; <a href="/#mens-story">남성공감</a> &gt; <a href="/vitality-care">활력관리</a>
          </nav>
          <article>
            <h1>${escapeHtml(story.title)}</h1>
            <p>${escapeHtml(story.excerpt)}</p>
            <img src="${escapeHtml(imagePath)}" alt="${escapeHtml(ogImageAlt)}" />
            <p>정력원이 제안하는 ${escapeHtml(story.body)}</p>
          </article>
          <aside>
            <h2>함께 읽을 글</h2>
            <ul>${relatedLinks}</ul>
          </aside>
        </main>`.trim();

      return {
        statusCode: 200,
        pathname,
        title,
        description,
        canonicalUrl,
        robots: "index,follow,max-image-preview:large",
        keywords: `${MAIN_KEYWORDS}, ${story.category}`,
        ogType: "article",
        ogImage,
        ogImageAlt,
        structuredData: [
          organizationSchema,
          websiteSchema,
          articleSchema,
          breadcrumbSchema,
        ],
        ssrSnapshotHtml,
      };
    }
  }

  return {
    statusCode: 404,
    pathname,
    title: NOT_FOUND_TITLE,
    description: NOT_FOUND_DESCRIPTION,
    canonicalUrl: `${cleanOrigin}/`,
    robots: "noindex,nofollow",
    keywords: MAIN_KEYWORDS,
    ogType: "website",
    ogImage: `${cleanOrigin}${KAMAGRA_PROMO_IMAGE}`,
    ogImageAlt: "중년활력 정력원 안내",
    structuredData: [organizationSchema, websiteSchema],
    ssrSnapshotHtml: `
      <main data-seo-snapshot="true">
        <h1>요청하신 페이지를 찾을 수 없습니다.</h1>
        <p>${escapeHtml(NOT_FOUND_DESCRIPTION)}</p>
        <a href="/">중년활력 정력원 홈으로 돌아가기</a>
      </main>`.trim(),
  };
}

export interface SitemapUrlEntry {
  loc: string;
  lastmod: string;
  changefreq: "daily" | "weekly" | "monthly";
  priority: string;
  images: Array<{ loc: string; title: string }>;
}

export function getSitemapEntries(
  origin: string = DEFAULT_CANONICAL_ORIGIN
): SitemapUrlEntry[] {
  const cleanOrigin = origin.replace(/\/+$/, "");
  const seenLocs = new Set<string>();
  const entries: SitemapUrlEntry[] = [];

  const pushUnique = (entry: SitemapUrlEntry) => {
    if (seenLocs.has(entry.loc)) return;
    seenLocs.add(entry.loc);
    const seenImages = new Set<string>();
    entry.images = entry.images.filter((img) => {
      if (seenImages.has(img.loc)) return false;
      seenImages.add(img.loc);
      return true;
    });
    entries.push(entry);
  };

  pushUnique({
    loc: `${cleanOrigin}/`,
    lastmod: SITE_LASTMOD,
    changefreq: "daily",
    priority: "1.0",
    images: [
      {
        loc: `${cleanOrigin}${KAMAGRA_PROMO_IMAGE}`,
        title: "정력원 카마그라 오랄젤리 100mg 1주일팩 공식 상품 이미지",
      },
      {
        loc: `${cleanOrigin}${STORY_UNIFIED_LOGO}`,
        title: "중년활력 정력원 대표 로고",
      },
    ],
  });

  pushUnique({
    loc: `${cleanOrigin}/vitality-care`,
    lastmod: SITE_LASTMOD,
    changefreq: "weekly",
    priority: "0.8",
    images: [
      {
        loc: `${cleanOrigin}${STORY_UNIFIED_LOGO}`,
        title: "중장년 활력관리 64편 가이드 대표 로고",
      },
    ],
  });

  mensStories.forEach((story, idx) => {
    const isKamagra = story.category.includes("카마그라");
    const imageLoc = isKamagra
      ? `${cleanOrigin}${KAMAGRA_PROMO_IMAGE}`
      : `${cleanOrigin}${STORY_UNIFIED_LOGO}`;
    const imageTitle = isKamagra
      ? `${story.title} - 정력원 카마그라 오랄젤리 100mg`
      : `${story.title} - 중년활력 정력원`;

    pushUnique({
      loc: `${cleanOrigin}${storyPath(idx)}`,
      lastmod: idx < 29 ? MENS_STORY_LASTMOD : VITALITY_STORY_LASTMOD,
      changefreq: "monthly",
      priority: "0.6",
      images: [
        {
          loc: imageLoc,
          title: imageTitle,
        },
      ],
    });
  });

  return entries;
}

export function buildSitemapXml(
  origin: string = DEFAULT_CANONICAL_ORIGIN
): string {
  const entries = getSitemapEntries(origin);
  const urlNodes = entries
    .map((entry) => {
      const imageXml = entry.images
        .map(
          (img) => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
    </image:image>`
        )
        .join("\n");

      return `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${escapeXml(entry.lastmod)}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
${imageXml}
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlNodes}
</urlset>
`;
}

export function buildRobotsTxt(
  origin: string = DEFAULT_CANONICAL_ORIGIN
): string {
  const cleanOrigin = origin.replace(/\/+$/, "");
  return `User-agent: *
Allow: /
Disallow: /api/

User-agent: Yeti
Allow: /
Disallow: /api/

Sitemap: ${cleanOrigin}/sitemap.xml
Feed: ${cleanOrigin}/rss.xml
`;
}

export function buildRssXml(
  origin: string = DEFAULT_CANONICAL_ORIGIN
): string {
  const cleanOrigin = origin.replace(/\/+$/, "");
  const latest = mensStories
    .map((story, idx) => ({ story, idx }))
    .slice(-15)
    .reverse();

  const itemsXml = latest
    .map(({ story, idx }) => {
      const url = `${cleanOrigin}${storyPath(idx)}`;
      return `    <item>
      <title>${escapeXml(story.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <category>${escapeXml(story.category)}</category>
      <description>${escapeXml(story.excerpt)}</description>
      <pubDate>Thu, 10 Dec 2026 00:00:00 GMT</pubDate>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${escapeXml(cleanOrigin)}</link>
    <description>${escapeXml(MAIN_META_DESCRIPTION)}</description>
    <language>ko-KR</language>
    <lastBuildDate>Thu, 10 Dec 2026 00:00:00 GMT</lastBuildDate>
    <atom:link href="${escapeXml(`${cleanOrigin}/rss.xml`)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}
