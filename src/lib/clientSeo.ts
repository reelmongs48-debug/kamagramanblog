import {
  DEFAULT_CANONICAL_ORIGIN,
  getRouteSeoMeta,
  serializeJsonLd,
} from "./seo";

let cachedCanonicalOrigin: string | null = null;

function resolveClientOrigin(): string {
  if (cachedCanonicalOrigin) return cachedCanonicalOrigin;
  if (typeof document !== "undefined") {
    const canonicalHref = document
      .querySelector('link[rel="canonical"]')
      ?.getAttribute("href");
    if (canonicalHref) {
      try {
        const parsed = new URL(canonicalHref);
        if (parsed.protocol === "http:" || parsed.protocol === "https:") {
          cachedCanonicalOrigin = parsed.origin;
          return cachedCanonicalOrigin;
        }
      } catch {
        // ignore invalid canonical URL
      }
    }
  }
  cachedCanonicalOrigin = DEFAULT_CANONICAL_ORIGIN;
  return cachedCanonicalOrigin;
}

function upsertMetaByName(name: string, content: string) {
  let node = document.querySelector(
    `meta[name="${name}"]`
  ) as HTMLMetaElement | null;
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute("name", name);
    document.head.appendChild(node);
  }
  node.setAttribute("content", content);
}

function upsertMetaByProperty(property: string, content: string) {
  let node = document.querySelector(
    `meta[property="${property}"]`
  ) as HTMLMetaElement | null;
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute("property", property);
    document.head.appendChild(node);
  }
  node.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let canonical = document.querySelector(
    'link[rel="canonical"]'
  ) as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = href;
}

export function applyClientSeo(pathname: string) {
  if (typeof document === "undefined") return;

  const origin = resolveClientOrigin();
  const seo = getRouteSeoMeta(pathname, origin);

  document.title = seo.title;

  upsertMetaByName("description", seo.description);
  upsertMetaByName("keywords", seo.keywords);
  upsertMetaByName("robots", seo.robots);
  upsertCanonical(seo.canonicalUrl);

  upsertMetaByProperty("og:type", seo.ogType);
  upsertMetaByProperty("og:title", seo.title);
  upsertMetaByProperty("og:description", seo.description);
  upsertMetaByProperty("og:url", seo.canonicalUrl);
  upsertMetaByProperty("og:image", seo.ogImage);
  upsertMetaByProperty("og:image:alt", seo.ogImageAlt);

  upsertMetaByName("twitter:title", seo.title);
  upsertMetaByName("twitter:description", seo.description);
  upsertMetaByName("twitter:image", seo.ogImage);

  const ldJsonPayload = serializeJsonLd(
    seo.structuredData.length === 1
      ? seo.structuredData[0]
      : {
          "@context": "https://schema.org",
          "@graph": seo.structuredData.map((item) => {
            const copy = { ...item };
            delete copy["@context"];
            return copy;
          }),
        }
  );

  let script = document.getElementById(
    "ssr-structured-data"
  ) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement("script");
    script.id = "ssr-structured-data";
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = ldJsonPayload;
}
