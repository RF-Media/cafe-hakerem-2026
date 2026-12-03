/**
 * Every schema.org node on the site is built here, from /content, so a fact has
 * one source. Each function returns a NODE, without its own `@context`: pages
 * ship exactly one `<script type="application/ld+json">` holding one `@graph`,
 * assembled by graph() and rendered by <PageGraph> (standard §5).
 *
 * Route-specific node builders (the menu, the catering service, the jachnun
 * product, the Hanukkah lists) stay next to their route, because they lean on
 * that page's own content and helpers. They return bare nodes too, and the page
 * hands them to <PageGraph nodes={[...]}>. The rule the standard cares about is
 * one assembly and one render per page, not that every node literal lives here.
 *
 * Nodes point at each other by `@id` instead of restating an entity. Those ids
 * resolve inside the one graph the page ships.
 */

import { business } from "@/content/business";
import type { FAQ } from "@/content/faqs";
import { pages, type PageKey } from "@/content/seo";

type Node = Record<string, unknown>;

const url = business.siteUrl;
export const CAFE_ID = `${url}/#cafe`;
export const WEBSITE_ID = `${url}/#website`;
export const CLUB_ID = `${url}/#club`;

const abs = (path: string) => (path === "/" ? `${url}/` : `${url}${path}`);
const ref = (id: string) => ({ "@id": id });

const openingHours = () =>
  business.hours
    .filter((h) => h.open && h.close && !h.open.startsWith("[TODO") && !h.close.startsWith("[TODO"))
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][h.day],
      opens: h.open,
      closes: h.close,
    }));

export const websiteNode = (): Node => (
{
    "@type": "WebSite",
    "@id": `${url}/#website`,
    url,
    name: business.name.he,
    alternateName: business.name.en,
    inLanguage: "he",
    publisher: { "@id": `${url}/#cafe` },
  }
);

export const cafeNode = (): Node => {
  const opens = openingHours();
  return (
{
    "@type": "CafeOrCoffeeShop",
    "@id": `${url}/#cafe`,
    name: business.name.he,
    alternateName: business.name.en,
    description: business.tagline.he,
    url,
    telephone: business.phone.tel,
    email: business.email.public,
    logo: `${url}/icons/icon-512.png`,
    image: [
      `${url}/images/storefront_shared.jpg`,
      `${url}/images/barista_shared.jpg`,
      `${url}/images/yard_shared.jpg`,
    ],
    priceRange: business.priceRange,
    servesCuisine: business.servesCuisine,
    currenciesAccepted: "ILS",
    hasMenu: `${url}/menu`,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street.he,
      addressLocality: business.address.city.he,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country.en,
    },
    containedInPlace: { "@type": "Place", name: business.address.neighborhood.he },
    areaServed: { "@type": "Place", name: `${business.address.city.he} והסביבה` },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "ישיבה בחוץ", value: true },
    ],
    geo:
      business.geo.latitude && business.geo.longitude
        ? {
            "@type": "GeoCoordinates",
            latitude: business.geo.latitude,
            longitude: business.geo.longitude,
          }
        : undefined,
    hasMap: `${url}/map`,
    openingHoursSpecification: opens.length ? opens : undefined,
    // Only the profile confirmed against the café's CoffeeStream shop. Map
    // links are not identity claims, and Facebook is still unverified.
    sameAs: [business.socials.instagram],
    hasMemberProgram: {
      "@type": "MemberProgram",
      "@id": `${url}/#club`,
      name: "מועדון הלקוחות של קפה הכרם",
      url: `${url}/coffee-club`,
      description: `כרטיסיית ניקובים דיגיטלית בחינם: ניקוב ראשון במתנה, ו${business.coffeestream.reward.he} בניקוב העשירי.`,
      // Required by Google's loyalty-program markup. One tier: every member
      // collects punches, which is a points benefit.
      hasTiers: [
        {
          "@type": "MemberProgramTier",
          "@id": `${url}/#club-member`,
          name: "חבר מועדון",
          hasTierBenefit: "https://schema.org/TierBenefitLoyaltyPoints",
          url: `${url}/coffee-club`,
        },
      ],
    },
  }
  );
};

/**
 * The page's own node. Every route gets one, including the home page and the
 * legal pages — a graph without a page node is the easiest omission to miss.
 */
export const pageNode = (
  key: PageKey,
  opts: { type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage"; about?: string; extra?: Node } = {},
): Node => {
  const page = pages[key];
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${abs(page.path)}#webpage`,
    url: abs(page.path),
    name: page.title,
    description: page.description,
    inLanguage: "he",
    isPartOf: ref(WEBSITE_ID),
    about: ref(opts.about ?? CAFE_ID),
    primaryImageOfPage: { "@type": "ImageObject", url: abs(page.image), caption: page.imageAlt },
    ...(opts.extra ?? {}),
  };
};

/**
 * The home crumb is prepended. An empty trail renders nothing: Google rejects a
 * BreadcrumbList with fewer than two items, which is why the home page has none.
 */
export const breadcrumbNode = (key: PageKey, trail: Array<{ name: string; href: string }>): Node | null => {
  if (!trail.length) return null;
  const full = [{ name: "דף הבית", href: "/" }, ...trail];
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(pages[key].path)}#breadcrumb`,
    itemListElement: full.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.href.startsWith("http") ? c.href : abs(c.href),
    })),
  };
};

/** Answers still holding a [TODO] are dropped: a placeholder an AI engine cites is worse than no citation. */
export const faqNode = (key: PageKey, items: FAQ[]): Node | null => {
  const real = items.filter((i) => !i.a.includes("[TODO"));
  if (!real.length) return null;
  return {
    "@type": "FAQPage",
    "@id": `${abs(pages[key].path)}#faq`,
    url: abs(pages[key].path),
    inLanguage: "he",
    about: ref(CAFE_ID),
    mainEntity: real.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
};

/** The single JSON-LD document a page ships. Nulls are dropped so callers can pass conditionals. */
export const graph = (nodes: Array<Node | null | undefined>) => ({
  "@context": "https://schema.org",
  "@graph": nodes.filter(Boolean),
});
