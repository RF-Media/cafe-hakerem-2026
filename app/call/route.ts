import { business } from "@/content/business";

/**
 * Tap-to-call for emails. The CoffeeStream campaign builder only allows
 * http(s) links, so a campaign's "call us" button points here and this hands
 * the phone a tel: URL. Not a page: never cached, never indexed.
 */
export function GET() {
  return new Response(null, {
    status: 302,
    headers: {
      Location: `tel:${business.phone.tel}`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
