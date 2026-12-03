/**
 * Titles, descriptions and share images for every public route, in one file so
 * `npm run check:geo` can audit their lengths and `/llms.txt` can list them.
 *
 * Titles run 30-60 characters; descriptions 140-160. `npm run check:seo` fails
 * the build on either, reading the shipped HTML.
 *
 * `lastModified` is the date this route's own content last changed, and it is
 * what /sitemap.xml reports. Update it when you change the route's copy. A
 * build-time `new Date()` claims all twelve pages changed on every deploy,
 * which is how a sitemap teaches Google and Bing to ignore its lastmod.
 */

export type PageSeo = { path: string; title: string; description: string; image: string; imageAlt: string; lastModified: string };

export const pages = {
  home: {
    path: "/",
    lastModified: "2026-11-26",
    // The live WordPress title, kept word for word so the home result Google
    // already shows doesn't change at launch.
    title: "קפה הכרם – בית קפה בגני תקווה | קפה, ארוחות בוקר ומגשי אירוח",
    description:
      "קפה הכרם, בית קפה בוטיקי ברחוב הכרמל 20 בגני תקווה: קפה שנטחן במקום, בורקס תורכי, מאפים חמים, מגשי אירוח, ג'חנון של שבת ומועדון לקוחות. פתוח גם בשבת.",
    image: "/images/og_home.jpg",
    imageAlt: "בריסטה של קפה הכרם ליד מכונת האספרסו, גני תקווה",
  },
  menu: {
    path: "/menu",
    lastModified: "2026-12-03",
    title: "התפריט שלנו | קפה הכרם - בית קפה בגני תקווה",
    description:
      "התפריט המלא של קפה הכרם בגני תקווה עם מחירים: בורקס תורכי בעבודת יד, כריכים ופוקאצ'ות, סלטים, מאפים, עוגות, קפה קר, מיצים סחוטים ומוצרי קפה לבית.",
    image: "/images/og_menu.jpg",
    imageAlt: "בורקס תורכי מוזהב של קפה הכרם בגני תקווה",
  },
  about: {
    path: "/about",
    lastModified: "2026-11-18",
    title: "הסיפור שלנו | קפה הכרם - בית קפה בגני תקווה",
    description:
      "הסיפור של קפה הכרם בגני תקווה: איך עגלת ג'חנון ובורקס של סוף שבוע הפכה לבית קפה שכונתי ברחוב הכרמל 20, עם קפה שנטחן במקום, מאפים חמים וחצר לשבת בה.",
    image: "/images/og_about.jpg",
    imageAlt: "החצר של קפה הכרם בגני תקווה, שמשיות ועצי דקל",
  },
  jachnun: {
    path: "/jachnun",
    lastModified: "2026-12-02",
    title: "ג'חנון של שבת להזמנה | קפה הכרם - בית קפה בגני תקווה",
    description:
      "ג'חנון תימני של קפה הכרם בגני תקווה: נאפה לילה שלם, מגיע עם ביצה, רסק וסחוג, ₪30 ליחידה. מזמינים באתר עד יום שישי 16:00, אוספים בשבת בין 08:00 ל-15:00.",
    image: "/images/og_jachnun.jpg",
    imageAlt: "ג'חנון תימני של קפה הכרם עם רסק עגבניות וביצה קשה",
  },
  catering: {
    path: "/catering",
    lastModified: "2026-11-24",
    title: "מגשי אירוח להזמנה | קפה הכרם - בית קפה בגני תקווה",
    description:
      "מגשי אירוח של קפה הכרם בגני תקווה: בורקס טורקי, כריכוני ביס ומגשים מתוקים לישיבות, אירוח בבית וימי הולדת. איסוף או משלוח באזור, הזמנה בטופס הפנייה.",
    image: "/images/og_catering.jpg",
    imageAlt: "מגש בורקס תורכי ומטבלים של קפה הכרם",
  },
  offers: {
    path: "/offers",
    lastModified: "2026-11-24",
    title: "מבצעים | קפה הכרם - בית קפה בגני תקווה",
    description:
      "מבצעים בקפה הכרם בגני תקווה: Happy Hour לחברי מועדון הלקוחות בין 14:00-19:00 עם 50% הנחה על קפה שני, 10% על התפריט וכוס יין ב-30 ש״ח, ועוד הטבות שמתחלפות.",
    image: "/images/og_offers.jpg",
    imageAlt: "Happy Hour לחברי מועדון הלקוחות של קפה הכרם, 14:00-19:00: 50% על קפה שני, 10% על כל התפריט, ₪30 לכוס יין",
  },
  hanukkah: {
    path: "/hanukkah",
    lastModified: "2026-12-03",
    title: "סופגניות חנוכה להזמנה | קפה הכרם - בית קפה בגני תקווה",
    description:
      "סופגניות חנוכה בקפה הכרם בגני תקווה: 15 טעמים מ-₪10 ליחידה, מארזים של 6, 12 או 20 סופגניות מ-₪50 ומארזי פרימיום. מזמינים בטלפון ואוספים ברחוב הכרמל 20.",
    image: "/images/og_hanukkah.jpg",
    imageAlt: "ארבע סופגניות מהקולקציה של קפה הכרם לחנוכה על צלחות זכוכית",
  },
  club: {
    path: "/coffee-club",
    lastModified: "2026-11-24",
    title: "מועדון הלקוחות | קפה הכרם - בית קפה בגני תקווה",
    description:
      "מועדון הלקוחות של קפה הכרם בגני תקווה: כרטיסיית ניקובים דיגיטלית בחינם, ניקוב ראשון במתנה, קפה חינם בניקוב העשירי, ומתנה ליום ההולדת. בלי אפליקציה.",
    image: "/images/og_coffee-club.jpg",
    imageAlt: "שתי כוסות קפה ממותגות של קפה הכרם וקרואסון",
  },
  contact: {
    path: "/contact",
    lastModified: "2026-11-13",
    title: "צור קשר, שעות וכתובת | קפה הכרם - בית קפה בגני תקווה",
    description:
      "קפה הכרם, רחוב הכרמל 20, גבעת סביון, גני תקווה. טלפון 053-557-4194, וואטסאפ, שעות פתיחה, חניה ומפה. פתוח שבעה ימים בשבוע, וגם בשבת בין 08:00 ל-21:00.",
    image: "/images/og_contact.jpg",
    imageAlt: "חזית קפה הכרם ברחוב הכרמל 20, גני תקווה",
  },
  map: {
    path: "/map",
    lastModified: "2026-11-18",
    title: "מפה והגעה | קפה הכרם - בית קפה בגני תקווה",
    description:
      "מפה והגעה לקפה הכרם: רחוב הכרמל 20, מרכז הבמה, גבעת סביון, גני תקווה. שעות פתיחה, חניה ברחוב ובחניון תת-קרקעי, וניווט ישיר ב-Google Maps או ב-Waze.",
    image: "/images/og_contact.jpg",
    imageAlt: "חזית קפה הכרם ברחוב הכרמל 20, גני תקווה",
  },
  privacy: {
    path: "/privacy",
    lastModified: "2026-12-02",
    title: "מדיניות פרטיות | קפה הכרם - בית קפה בגני תקווה",
    description:
      "מדיניות הפרטיות של אתר קפה הכרם בגני תקווה: אילו פרטים נאספים בהזמנות ובטפסים, למה הם משמשים, מה קורה בהרשמה למועדון, ואיך מבקשים למחוק אותם.",
    image: "/images/og_home.jpg",
    imageAlt: "קפה הכרם, גני תקווה",
  },
  accessibility: {
    path: "/accessibility",
    lastModified: "2026-11-24",
    title: "הצהרת נגישות | קפה הכרם - בית קפה בגני תקווה",
    description:
      "הצהרת הנגישות של אתר קפה הכרם בגני תקווה: מה נבדק באתר, איך משתמשים בתפריט הנגישות, ואיך פונים אלינו בטלפון או בדוא\"ל אם משהו לא נגיש עבורכם.",
    image: "/images/og_home.jpg",
    imageAlt: "קפה הכרם, גני תקווה",
  },
} satisfies Record<string, PageSeo>;

export type PageKey = keyof typeof pages;
