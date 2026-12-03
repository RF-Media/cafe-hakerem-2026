/**
 * Holiday promotions band for the home page.
 *
 * Hidden by default (`enabled: false`); the café supplies copy and flips the
 * flag when a holiday promotion is live.
 */

export const homeHolidays = {
  /** Hidden at the café's request (2026-11-14); true brings the band back. */
  enabled: false,
  eyebrow: "מבצעי חגים",
  title: "משהו מיוחד לחג",
  body: "",
};

/**
 * Winter Edition: the seasonal soup, featured in a band right under the /menu
 * hero. `enabled` is the one switch. Name, description and price are read from
 * the item in content/menu.ts (`categoryId` + `itemName`), so /menu and the
 * band can't quote different numbers; a rename there hides the band.
 */
export const winterSpecial = {
  enabled: true,
  anchor: "winter",
  categoryId: "specials",
  itemName: "מרק בטטה",
  edition: "Winter Edition",
  eyebrow: "חדש בתפריט",
  sealLabel: "מהדורת חורף",
  lede: "חדש בקפה הכרם לימים הקרים: מרק בטטה קטיפתי, עם בצל ירוק, שמן זית וקרוטונים פריכים מעל.",
  ingredients: ["בטטה", "בצל ירוק", "שמן זית", "קרוטונים"],
  ingredientsLabel: "מה בקערה",
  priceLabel: "לקערה",
  cta: "לתפריט המיוחדים",
  ctaHref: "/menu#specials",
  ghost: "WINTER",
  artLabel: "איור של קערת מרק בטטה כתום עם בצל ירוק, שמן זית וקרוטונים, ואדים עולים ממנה",
};

/**
 * Temporary Hanukkah campaign. `enabled` is the one switch: true shows the
 * card beside "מה בא לכם היום?" (below the hero on phones) and adds the
 * Hanukkah section above the `homeHolidays` band; false removes the card and the section.
 *
 * No approved Hanukkah offers exist in the project (content/offers.ts has none,
 * and the café hasn't supplied holiday promotions), so per the brief the button
 * reads "לחנוכה בקפה הכרם" rather than "למבצעי חנוכה", and the section is a
 * greeting, not a list of deals.
 */
export const hanukkahCampaign = {
  enabled: true,
  /** Section hidden for now (2026-11-18); the card stays and says "בקרוב" instead of linking. */
  sectionEnabled: false,
  /** The sufganiyot page (content/hanukkah.ts). While true, the card links to it. */
  pageEnabled: true,
  page: "/hanukkah",
  anchor: "hanukkah",
  image: "/images/sufganiyah.png",
  imageAlt: "סופגנייה עם אבקת סוכר",
  card: {
    title: "חנוכה שמח בקפה הכרם",
    line: "15 טעמי סופגניות ומארזים להזמנה מראש.",
    cta: "לסופגניות חנוכה",
    soon: "בקרוב",
  },
  section: {
    eyebrow: "חג אורים שמח",
    title: "חנוכה בקפה הכרם",
    body: "חג אורים שמח מכל הצוות של קפה הכרם בגני תקווה. קפה חם וסופגנייה. חג שמח.",
  },
};
