#!/usr/bin/env tsx
/**
 * The SEO/GEO gate, run on the real built HTML in `.next/server/app` — what
 * actually ships, not what the source intends to ship. It runs inside
 * `npm run build`, so it blocks a Vercel deploy.
 *
 * `check:geo` is the source-level pre-check (metadata exports, FAQ copy). This
 * one catches the whole class of problems a source check structurally cannot
 * see: how many JSON-LD blocks a page ends up with, whether the graph has a
 * page node, whether two nodes collide on an `@id`, whether a noindex route is
 * still sitting in the sitemap. Those all pass every external validator.
 */

import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { business } from "../content/business";
import { pages, type PageKey } from "../content/seo";

const APP = join(process.cwd(), ".next/server/app");

/** Built file per route, and the FAQ floor for each. Legal pages carry fewer. */
const ROUTES: Record<PageKey, { file: string; minFaq: number }> = {
  home: { file: "index.html", minFaq: 5 },
  menu: { file: "menu.html", minFaq: 5 },
  about: { file: "about.html", minFaq: 5 },
  jachnun: { file: "jachnun.html", minFaq: 5 },
  catering: { file: "catering.html", minFaq: 5 },
  offers: { file: "offers.html", minFaq: 3 },
  hanukkah: { file: "hanukkah.html", minFaq: 3 },
  club: { file: "coffee-club.html", minFaq: 3 },
  contact: { file: "contact.html", minFaq: 3 },
  map: { file: "map.html", minFaq: 2 },
  privacy: { file: "privacy.html", minFaq: 2 },
  accessibility: { file: "accessibility.html", minFaq: 2 },
};

/** Routes allowed to ship `noindex`. Everywhere else it is a build failure: that
 *  blanket rule is what stops the site being deindexed by one careless commit. */
const NOINDEX_OK = new Set<PageKey>(["privacy"]);

const NAME_HE = business.name.he;
const errors: string[] = [];
const fail = (route: string, message: string) => errors.push(`  ${route}: ${message}`);

const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const stripTags = (s: string) => decode(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const attr = (html: string, re: RegExp) => decode((re.exec(html) || [])[1] || "");

if (!existsSync(APP)) {
  console.error("❌ check-seo: no build found. Run `next build` first.");
  process.exit(1);
}

/** The sitemap is prerendered as a route handler body. */
const sitemapBody = (() => {
  const direct = join(APP, "sitemap.xml.body");
  if (existsSync(direct)) return readFileSync(direct, "utf8");
  // `sitemap.xml` itself is a directory in the Next output, so match files only.
  const found = readdirSync(APP, { withFileTypes: true }).find((e) => e.isFile() && e.name.startsWith("sitemap.xml") && !e.name.endsWith(".meta"));
  return found ? readFileSync(join(APP, found.name), "utf8") : null;
})();
if (!sitemapBody) fail("/sitemap.xml", "no built sitemap found");

const seenTitles = new Map<string, string>();
const seenDescriptions = new Map<string, string>();

for (const [key, { file, minFaq }] of Object.entries(ROUTES) as [PageKey, { file: string; minFaq: number }][]) {
  const route = pages[key].path;
  const path = join(APP, file);
  if (!existsSync(path)) {
    fail(route, `missing built page ${file}`);
    continue;
  }
  const html = readFileSync(path, "utf8");
  const withoutScripts = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "");
  const visible = stripTags(withoutScripts.replace(/<head>[\s\S]*?<\/head>/, ""));

  // ---- Metadata
  const title = attr(html, /<title>([^<]*)<\/title>/);
  if (title.length < 30 || title.length > 60) fail(route, `title is ${title.length} chars (want 30–60): ${title}`);
  if (!title.includes(NAME_HE)) fail(route, `title lacks the brand name: ${title}`);
  const description = attr(html, /<meta name="description" content="([^"]*)"/);
  if (description.length < 140 || description.length > 160) fail(route, `meta description is ${description.length} chars (want 140–160)`);

  const titleOwner = seenTitles.get(title);
  if (titleOwner) fail(route, `title duplicates ${titleOwner}`);
  else seenTitles.set(title, route);
  const descOwner = seenDescriptions.get(description);
  if (descOwner) fail(route, `meta description duplicates ${descOwner}`);
  else seenDescriptions.set(description, route);

  if (!attr(html, /<meta property="og:image" content="([^"]*)"/)) fail(route, "no og:image");

  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  const expected = route === "/" ? business.siteUrl : `${business.siteUrl}${route}`;
  if (canonical !== expected) fail(route, `canonical is ${canonical || "(missing)"}, want ${expected}`);

  // ---- Indexability, and the sitemap agreeing with it
  const noindexed = /<meta name="robots" content="[^"]*noindex/.test(html);
  const inSitemap = sitemapBody !== null && new RegExp(`<loc>${expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/?</loc>`).test(sitemapBody);
  if (NOINDEX_OK.has(key)) {
    if (!noindexed) fail(route, "listed as intentionally noindexed but the page does not say noindex");
    if (inSitemap) fail(route, "noindex but still listed in sitemap.xml");
  } else {
    if (noindexed) fail(route, "says noindex but is not on the NOINDEX_OK allowlist");
    if (!inSitemap) fail(route, "indexable but missing from sitemap.xml");
  }

  // ---- Headings
  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) fail(route, `has ${h1s.length} <h1> elements`);

  // ---- JSON-LD: exactly one block, holding one @graph
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (blocks.length !== 1) fail(route, `${blocks.length} JSON-LD blocks (want exactly 1, holding one @graph)`);
  const nodes: Record<string, unknown>[] = [];
  for (const m of blocks) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(m[1]);
    } catch {
      fail(route, "invalid JSON-LD block");
      continue;
    }
    const doc = parsed as Record<string, unknown>;
    if (!Array.isArray(doc["@graph"])) {
      fail(route, "JSON-LD block is not a single @graph");
      nodes.push(doc);
    } else {
      nodes.push(...(doc["@graph"] as Record<string, unknown>[]));
    }
  }

  const typeOf = (n: Record<string, unknown>) => ([] as string[]).concat(n["@type"] as string | string[]).filter(Boolean);
  const ids = nodes.map((n) => n["@id"]).filter(Boolean) as string[];
  const dupe = ids.find((id, i) => ids.indexOf(id) !== i);
  if (dupe) fail(route, `two @graph nodes share an @id: ${dupe}`);

  if (!nodes.some((n) => typeOf(n).some((t) => /Page$/.test(t) && t !== "FAQPage"))) fail(route, "no page node in the @graph");
  if (!nodes.some((n) => typeOf(n).includes("CafeOrCoffeeShop"))) fail(route, "no CafeOrCoffeeShop node in the @graph");
  if (!nodes.some((n) => typeOf(n).includes("WebSite"))) fail(route, "no WebSite node in the @graph");
  if (JSON.stringify(nodes).includes("[TODO")) fail(route, "schema contains [TODO");

  // ---- FAQ: in schema only if visible on the page
  const faq = nodes.find((n) => typeOf(n).includes("FAQPage"));
  if (!faq) fail(route, "no FAQPage node");
  else {
    const entities = (faq.mainEntity ?? []) as { name: string }[];
    if (entities.length < minFaq) fail(route, `only ${entities.length} FAQs (want ${minFaq}+)`);
    for (const q of entities) if (!visible.includes(q.name)) fail(route, `FAQ in schema but not on the page: ${q.name}`);
  }

  // ---- Breadcrumbs everywhere but home
  if (route !== "/") {
    const crumbs = nodes.find((n) => typeOf(n).includes("BreadcrumbList"));
    const items = (crumbs?.itemListElement ?? []) as { item: string }[];
    if (!crumbs || items.length < 2) fail(route, "no BreadcrumbList with 2+ items");
    else if (items.some((c) => !/^https?:\/\//.test(c.item))) fail(route, "breadcrumb URLs are not absolute");
  }
}

// ---- Sitemap lastmod must be content dates, not the build clock
if (sitemapBody) {
  const mods = [...sitemapBody.matchAll(/<lastmod>([^<]*)<\/lastmod>/g)].map((m) => m[1]);
  if (mods.some((m) => m.includes("T"))) fail("/sitemap.xml", "lastmod carries a timestamp, which means it came from the build clock, not from content");
  if (mods.length > 1 && new Set(mods).size === 1) fail("/sitemap.xml", `every lastmod is ${mods[0]}: a per-deploy date teaches crawlers to ignore the field`);
  if (/<priority>|<changefreq>/.test(sitemapBody)) fail("/sitemap.xml", "priority/changefreq are ignored by Google and Bing; drop them");
}

if (errors.length) {
  console.error(`\n❌ check-seo: ${errors.length} problem(s) in the built HTML:\n${errors.join("\n")}\n`);
  process.exit(1);
}
console.log(`✅ check-seo: ${Object.keys(ROUTES).length} routes — one @graph each, metadata, FAQs, breadcrumbs, canonicals and sitemap all pass.`);
