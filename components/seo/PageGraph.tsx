/**
 * The one JSON-LD block a page ships: a single `@graph` holding the café, the
 * website, this page's node, its breadcrumb, its FAQ, and whatever else the
 * route adds (the menu, the catering service, the jachnun product, the Hanukkah
 * lists).
 *
 * One block per page, rendered once, is the rule (standard §5). Do not add a
 * second <JsonLd> to a page, and never emit schema from a layout: that is how a
 * page ends up shipping the café twice, and it passes every external validator
 * while breaking the standard.
 *
 * `faqs` and `trail` take the same arrays the page already renders, so schema
 * cannot drift from what a visitor sees.
 */

import type { FAQ } from "@/content/faqs";
import type { PageKey } from "@/content/seo";
import { breadcrumbNode, cafeNode, faqNode, graph, pageNode, websiteNode } from "@/lib/schema";
import { JsonLd } from "./JsonLd";

type Node = Record<string, unknown>;

export type Crumb = { name: string; href: string };

export function PageGraph({
  page,
  type,
  about,
  pageExtra,
  trail = [],
  faqs = [],
  nodes = [],
}: {
  page: PageKey;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  /** `@id` this page is primarily about, when it is not the café itself (e.g. the club). */
  about?: string;
  /** Extra fields merged into this page's node, such as `dateModified` or a richer image list. */
  pageExtra?: Node;
  trail?: Crumb[];
  faqs?: FAQ[];
  /** Route-specific nodes, built next to the route and passed in bare. */
  nodes?: Array<Node | null | undefined>;
}) {
  return (
    <JsonLd
      data={graph([
        cafeNode(),
        websiteNode(),
        pageNode(page, { type, about, extra: pageExtra }),
        breadcrumbNode(page, trail),
        faqNode(page, faqs),
        ...nodes,
      ])}
    />
  );
}
