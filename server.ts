import "dotenv/config";
import fs from "fs";
import path from "path";
import express, { type Request, type Response } from "express";
import {
  DEFAULT_CANONICAL_ORIGIN,
  buildRobotsTxt,
  buildRssXml,
  buildSitemapXml,
  escapeHtml,
  getRouteSeoMeta,
  serializeJsonLd,
} from "./src/lib/seo.ts";

const HOST_HEADER_PATTERN = /^[a-z0-9.-]+(?::\d{1,5})?$/i;

function parseValidOrigin(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === "MY_APP_URL") return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.origin;
    }
  } catch {
    // ignore malformed URL
  }
  return null;
}

function resolvePublicOrigin(req: Request): string {
  const explicitCanonical =
    parseValidOrigin(process.env.SITE_URL) ||
    parseValidOrigin(process.env.CANONICAL_DOMAIN);
  if (explicitCanonical) {
    return explicitCanonical;
  }

  const allowedRaw = process.env.ALLOWED_HOSTS?.trim();
  if (allowedRaw) {
    const allowedSet = new Set(
      allowedRaw
        .split(",")
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean)
    );
    const forwardedHost = req.get("x-forwarded-host")?.split(",")[0]?.trim();
    const rawHost = (forwardedHost || req.get("host") || "").toLowerCase();
    const hostWithoutPort = rawHost.split(":")[0];

    if (
      rawHost &&
      HOST_HEADER_PATTERN.test(rawHost) &&
      !rawHost.includes("..") &&
      (allowedSet.has(rawHost) || allowedSet.has(hostWithoutPort))
    ) {
      const forwardedProto = req.get("x-forwarded-proto");
      const protoCandidate = forwardedProto
        ?.split(",")[0]
        ?.trim()
        .toLowerCase();
      const proto =
        protoCandidate === "http" || protoCandidate === "https"
          ? protoCandidate
          : req.protocol === "http"
          ? "http"
          : "https";
      return `${proto}://${rawHost}`;
    }
  }

  return DEFAULT_CANONICAL_ORIGIN;
}

function injectSeoIntoHtml(
  templateHtml: string,
  pathname: string,
  origin: string
): { statusCode: number; html: string } {
  const seo = getRouteSeoMeta(pathname, origin);
  let html = templateHtml;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(seo.title)}</title>`
  );

  html = html.replace(
    /<meta\s+name=["']?description["']?[\s\S]*?>/i,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`
  );

  html = html.replace(
    /<meta\s+name=["']?keywords["']?[\s\S]*?>/i,
    `<meta name="keywords" content="${escapeHtml(seo.keywords)}" />`
  );

  if (seo.canonicalUrl) {
    html = html.replace(
      /<link\s+rel=["']?canonical["']?[\s\S]*?>/i,
      `<link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`
    );
  } else {
    html = html.replace(/<link\s+rel=["']?canonical["']?[\s\S]*?>\s*/i, "");
  }

  html = html.replace(
    /<meta\s+name=["']?robots["']?[\s\S]*?>/i,
    `<meta name="robots" content="${escapeHtml(seo.robots)}" />`
  );

  html = html.replace(
    /<meta\s+property=["']?og:type["']?[\s\S]*?>/i,
    `<meta property="og:type" content="${escapeHtml(seo.ogType)}" />`
  );

  html = html.replace(
    /<meta\s+property=["']?og:title["']?[\s\S]*?>/i,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`
  );

  html = html.replace(
    /<meta\s+property=["']?og:description["']?[\s\S]*?>/i,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`
  );

  if (seo.canonicalUrl) {
    html = html.replace(
      /<meta\s+property=["']?og:url["']?[\s\S]*?>/i,
      `<meta property="og:url" content="${escapeHtml(seo.canonicalUrl)}" />`
    );
  } else {
    html = html.replace(/<meta\s+property=["']?og:url["']?[\s\S]*?>\s*/i, "");
  }

  html = html.replace(
    /<meta\s+property=["']?og:image["']?[\s\S]*?>/i,
    `<meta property="og:image" content="${escapeHtml(seo.ogImage)}" />`
  );

  html = html.replace(
    /<meta\s+property=["']?og:image:alt["']?[\s\S]*?>/i,
    `<meta property="og:image:alt" content="${escapeHtml(seo.ogImageAlt)}" />`
  );

  html = html.replace(
    /<meta\s+name=["']?twitter:title["']?[\s\S]*?>/i,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`
  );

  html = html.replace(
    /<meta\s+name=["']?twitter:description["']?[\s\S]*?>/i,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`
  );

  html = html.replace(
    /<meta\s+name=["']?twitter:image["']?[\s\S]*?>/i,
    `<meta name="twitter:image" content="${escapeHtml(seo.ogImage)}" />`
  );

  const naverToken = process.env.NAVER_SITE_VERIFICATION?.trim();
  if (naverToken) {
    html = html.replace(
      /<meta\s+name=["']?naver-site-verification["']?[\s\S]*?>/i,
      `<meta name="naver-site-verification" content="${escapeHtml(naverToken)}" />`
    );
  }

  const googleToken = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  if (googleToken) {
    html = html.replace(
      /<meta\s+name=["']?google-site-verification["']?[\s\S]*?>/i,
      `<meta name="google-site-verification" content="${escapeHtml(googleToken)}" />`
    );
  }

  if (seo.structuredData.length === 0) {
    html = html.replace(
      /<script\s+id=["']?ssr-structured-data["']?\s+type=["']?application\/ld\+json["']?[^>]*>[\s\S]*?<\/script>\s*/i,
      ""
    );
  } else {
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

    html = html.replace(
      /<script\s+id=["']?ssr-structured-data["']?\s+type=["']?application\/ld\+json["']?[^>]*>[\s\S]*?<\/script>/i,
      `<script id="ssr-structured-data" type="application/ld+json">${ldJsonPayload}</script>`
    );
  }

  html = html.replace(
    /<div\s+id=["']?root["']?\s*><\/div>/i,
    `<div id="root">${seo.ssrSnapshotHtml}</div>`
  );

  return { statusCode: seo.statusCode, html };
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === "production";
  const rootDir = process.cwd();
  const distDir = path.resolve(rootDir, "dist");

  // Trust single reverse-proxy hop safely
  app.set("trust proxy", 1);
  app.set("strict routing", true);
  app.disable("x-powered-by");

  app.get("/sitemap.xml", (req: Request, res: Response) => {
    const origin = resolvePublicOrigin(req);
    const xml = buildSitemapXml(origin);
    res.status(200);
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.send(xml);
  });

  app.get("/robots.txt", (req: Request, res: Response) => {
    const origin = resolvePublicOrigin(req);
    const robots = buildRobotsTxt(origin);
    res.status(200);
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.send(robots);
  });

  app.get(["/rss.xml", "/feed.xml"], (req: Request, res: Response) => {
    const origin = resolvePublicOrigin(req);
    const rss = buildRssXml(origin);
    res.status(200);
    res.setHeader("Content-Type", "application/rss+xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.send(rss);
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom",
    });
    app.use(vite.middlewares);

    app.get("*", async (req: Request, res: Response) => {
      try {
        if (/\.[a-z0-9]{2,8}$/i.test(req.path)) {
          res.status(404).type("text/plain").send("Not Found");
          return;
        }
        if (req.path.length > 1 && req.path.endsWith("/")) {
          const cleanPath = req.path.replace(/\/+$/, "") || "/";
          const queryIdx = req.originalUrl.indexOf("?");
          const suffix = queryIdx >= 0 ? req.originalUrl.slice(queryIdx) : "";
          res.redirect(301, `${cleanPath}${suffix}`);
          return;
        }
        const origin = resolvePublicOrigin(req);
        const rawTemplate = fs.readFileSync(
          path.resolve(rootDir, "index.html"),
          "utf8"
        );
        const transformed = await vite.transformIndexHtml(
          req.originalUrl,
          rawTemplate
        );
        const { statusCode, html } = injectSeoIntoHtml(
          transformed,
          req.path,
          origin
        );
        if (statusCode === 404) {
          res.setHeader("X-Robots-Tag", "noindex, nofollow");
        }
        res.status(statusCode).type("text/html; charset=utf-8").send(html);
      } catch (err) {
        res.status(500).type("text/plain").send("Internal Server Error");
        console.error("[SSR Error]", err);
      }
    });
  } else {
    app.use(express.static(distDir, { index: false }));

    const prodTemplatePath = path.resolve(distDir, "index.html");
    const prodTemplate = fs.existsSync(prodTemplatePath)
      ? fs.readFileSync(prodTemplatePath, "utf8")
      : fs.readFileSync(path.resolve(rootDir, "index.html"), "utf8");

    app.get("*", (req: Request, res: Response) => {
      if (/\.[a-z0-9]{2,8}$/i.test(req.path)) {
        res.status(404).type("text/plain").send("Not Found");
        return;
      }
      if (req.path.length > 1 && req.path.endsWith("/")) {
        const cleanPath = req.path.replace(/\/+$/, "") || "/";
        const queryIdx = req.originalUrl.indexOf("?");
        const suffix = queryIdx >= 0 ? req.originalUrl.slice(queryIdx) : "";
        res.redirect(301, `${cleanPath}${suffix}`);
        return;
      }
      const origin = resolvePublicOrigin(req);
      const { statusCode, html } = injectSeoIntoHtml(
        prodTemplate,
        req.path,
        origin
      );
      if (statusCode === 404) {
        res.setHeader("X-Robots-Tag", "noindex, nofollow");
      }
      res.status(statusCode).type("text/html; charset=utf-8").send(html);
    });
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(
      `[Server] Listening on http://0.0.0.0:${port} (${isProd ? "production" : "development"})`
    );
  });
}

startServer();
