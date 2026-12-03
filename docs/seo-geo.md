# SEO/GEO — cafehakerem.co.il

Measured against `~/.claude/standards/web-seo-geo.md`. This file is the
site-specific half: the entity table, the schema map, the indexing decisions, the
query list and the audit log. The rules themselves are in the standard and in
CLAUDE.md; nothing here restates them.

Facts are not copied here. The entity table names the `content/business.ts` field
for each value, so there stays exactly one place to change it.

## 1. Entity table

| Fact | Source field |
|---|---|
| Name (Hebrew) | `business.name.he` |
| Name (English) | `business.name.en` |
| Street / city / postal code | `business.address.*` |
| Neighborhood | `business.address.neighborhood.he` (schema `containedInPlace`) |
| Phone | `business.phone.tel` |
| Public email | `business.email.public` |
| Coordinates | `business.geo` |
| Opening hours | `business.hours` (one source for /contact, the JSON-LD and /menu) |
| Price range / cuisine | `business.priceRange`, `business.servesCuisine` |
| Instagram | `business.socials.instagram` |
| Loyalty club | `business.coffeestream` |

`sameAs` carries only the Instagram profile confirmed against the café's
CoffeeStream shop. Map links are not identity claims, and the Facebook page is
still unverified, so neither is asserted.

## 2. Schema map

Every route ships **exactly one** `<script type="application/ld+json">` holding
one `@graph`. `lib/schema.ts` builds the nodes, `<PageGraph>` assembles and
renders them once. Nodes reference each other by `@id` — `/#cafe`, `/#website`,
`/#club`, `<url>#webpage`, `<url>#breadcrumb`, `<url>#faq` — and those ids
resolve inside the single graph the page ships.

Shared by every route: `CafeOrCoffeeShop` (`/#cafe`, carrying the address, hours,
geo, `hasMenu`, `hasMap` and the `MemberProgram`), `WebSite` (`/#website`), the
page node, and `FAQPage`. Every route but `/` adds `BreadcrumbList`.

| Route | Page node | Route-specific nodes |
|---|---|---|
| `/` | `WebPage` | — |
| `/menu` | `WebPage` | `Menu` → `MenuSection` → `MenuItem` with `Offer` |
| `/about` | `AboutPage` | — |
| `/jachnun` | `WebPage` | `Product` with a `PreOrder` `Offer` |
| `/catering` | `WebPage` | `Service` + `OfferCatalog` (trays priced on request, so `Service` not `Product`) |
| `/offers` | `WebPage` | `OfferCatalog` |
| `/hanukkah` | `WebPage` + `dateModified` and the collection's images | `ItemList` of flavour `Product`s, `OfferCatalog` of bundles |
| `/coffee-club` | `WebPage`, `about` → `/#club` | — |
| `/contact` | `ContactPage` | — |
| `/map` | `WebPage` | — |
| `/accessibility` | `WebPage` | — |
| `/privacy` | `WebPage` | — (noindex) |

Route-specific node builders stay next to their route — `menuNode()`,
`serviceNode()`, `productNode()`, `offersNode()`, `hanukkahNodes()` — because
they lean on that page's own content and helpers. They return bare nodes and the
page passes them to `<PageGraph nodes={[...]}>`. What the standard requires is
one assembly and one render per page, not that every node literal lives in
`lib/schema.ts`.

Schema states only what the page visibly shows. FAQ nodes are built from the same
items array `<FAQBlock>` renders, and `check:seo` fails any FAQ that appears in
schema but not in the page text. Answers holding `[TODO]` are dropped. No
self-hosted review or rating markup.

## 3. Indexing

| Route | Indexable | In sitemap |
|---|---|---|
| All eleven content routes | yes | yes |
| `/privacy` | **no** — `noindex, follow` | no |

`/privacy` sets its own robots through `pageMetadata("privacy", { robots: ... })`.
`check:seo` holds a `NOINDEX_OK` allowlist naming it, fails `noindex` on any
other route, fails `/privacy` if it *stops* saying `noindex`, and fails any
route whose sitemap presence disagrees with its indexability. The blanket rule is
what prevents an accidental deindex; the allowlist is the deliberate exception.

`/sitemap.xml` is a hand-written route handler rather than `app/sitemap.ts`,
because Next 14.2's sitemap type silently drops the `images` field. `lastmod`
comes from each route's `lastModified` in `content/seo.ts` — a content date, not
the build clock. `changefreq` and `priority` are gone: both engines ignore them,
and a per-deploy `lastmod` on every URL trains them to ignore that too.

## 4. Query list

| Query | Page that answers it |
|---|---|
| בית קפה גני תקווה | `/` |
| קפה הכרם | `/` |
| ארוחת בוקר גני תקווה | `/`, `/menu` |
| בורקס תורכי גני תקווה | `/menu` |
| תפריט ומחירים | `/menu` |
| ג'חנון של שבת להזמנה | `/jachnun` |
| מגשי אירוח גני תקווה | `/catering` |
| סופגניות חנוכה גני תקווה | `/hanukkah` |
| מועדון לקוחות קפה | `/coffee-club` |
| שעות פתיחה / פתוח בשבת | `/contact`, `/` |
| איך מגיעים / חניה | `/map`, `/contact` |

## 5. Build gates

Two gates, deliberately split by what they can see:

- **`npm run check:seo`** — `scripts/check-seo.ts`, reads the built HTML in
  `.next/server/app`. **Runs inside `npm run build`, so it blocks a Vercel
  deploy.** Fails on: title outside 30–60 or missing the brand name; description
  outside 140–160; a title or description duplicating another route's; missing
  `og:image`; a wrong canonical; `noindex` off the allowlist, a missing `noindex`
  on it, or a route whose sitemap presence disagrees with its indexability; an
  `<h1>` count other than one; anything but exactly one JSON-LD block holding one
  `@graph`; a graph missing a page node, the café node or the website node; two
  nodes sharing an `@id`; `[TODO]` in schema; fewer FAQs than the route's floor,
  or an FAQ in schema that is not in the page text; a missing or single-item
  `BreadcrumbList` off the home page; and a sitemap carrying timestamps, one
  repeated date, `priority` or `changefreq`.
- **`npm run check:geo`** — `scripts/check-geo.ts`, the source-level pre-check
  (metadata exports present, FAQ copy length, title/description targets). Runs in
  `preflight`. Its title target is kept at 30–60 so the two gates cannot
  contradict each other.

Alongside: `check:todos`, `check:alt`, `check:trackers`.

**Known gap.** Both gates read files. Neither can check HTTP status codes, a real
404, or redirects — that stays a live-site check, done by hand or through the
`coffeesearch` skill.

## 6. Audit log

### 2026-12-03 — Structured data consolidated; the gate moved onto the build

The prompt for this was the same audit on lafarina.co the day before. The shape
of the problem was identical, and in one respect worse.

What was wrong:

- **The gate never ran on a deploy.** `build` was `next build`; `check:geo` lived
  only in `preflight`, run by hand. Vercel runs `build`, so nothing was enforced
  on any deploy. This is the finding that matters most — every other item below
  is a thing a running gate would have caught.
- **The gate could not see the shipped HTML.** `check-geo.ts` reads
  `content/seo.ts` and the page sources. It structurally cannot count JSON-LD
  blocks, spot a missing page node, or catch two nodes sharing an `@id`.
- **Its title threshold had drifted** to `<70`, a warn, against the standard's
  30–60.
- **Two to four JSON-LD blocks per route.** `globalSchema()` came from
  `app/layout.tsx`, then each page added its own, plus separate `<FAQSchema>` and
  `<BreadcrumbSchema>` components. `/` had no page node at all, and the simple
  page nodes carried no `@id`, so nothing could reference them.
- **`lastmod` was `new Date().toISOString()`** on all eleven sitemap URLs, every
  deploy, plus `priority` and `changefreq`.
- No `docs/seo-geo.md`.

What changed:

- `lib/schema.ts` is new and holds the shared nodes — café, website, page,
  breadcrumb, FAQ — each without its own `@context`. `components/seo/PageGraph.tsx`
  assembles and renders one graph per page. `FAQSchema.tsx` and
  `BreadcrumbSchema.tsx` are gone; the layout emits no schema. Page nodes now
  carry `<url>#webpage` ids, and breadcrumb and FAQ nodes carry ids too.
- `scripts/check-seo.ts` is new, reads the built HTML, and runs inside `build`.
  Verified by tampering with a built page: injecting a second JSON-LD block made
  it fail with all three expected errors, and it passed again once restored.
- `content/seo.ts` carries a per-route `lastModified`; the sitemap reports it and
  no longer sends `priority` or `changefreq`.
- `check-geo.ts`'s title target aligned to 30–60.

Verified on the build: all twelve routes ship one block, one graph, a page node,
and no repeated `@id`. The sitemap carries eleven URLs across six distinct
content dates, with `/privacy` absent and `noindex`.

Not done in this pass:

- Nothing was submitted to Google or Bing, and no live-site reconcile was run for
  this site. `sc-domain:cafehakerem.co.il` and `https://www.cafehakerem.co.il/`
  are both verified in Search Console and were not touched.
- The schema was not re-validated through the Rich Results Test after the
  consolidation. Worth doing once this deploys, since the node set changed shape.
