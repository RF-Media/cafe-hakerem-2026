/**
 * Winter Edition: the seasonal soup, as a poster band under the /menu hero.
 * Split layout: the dish on the start side (name, what's in it, price, CTA),
 * the bowl on the end side. No photo of the soup exists yet, so the bowl is
 * authored line art drawn top-down; the steam is its only motion.
 */
import { Button } from "@/components/ui/Button";
import { IconArrow, IconSpark } from "@/components/ui/icons";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { menuCategories } from "@/content/menu";
import { winterSpecial as w } from "@/content/holidays";

/* The soup's own colour, the way a photo would bring it. Not a UI token. */
const SOUP_LIGHT = "#F2A55A";
const SOUP_DEEP = "#D9762F";
const CROUTON = "#E2B46A";
const CROUTON_EDGE = "#A8722F";
const SCALLION = "#5E8F4E";

const croutons = [
  { x: 168, y: 150, r: -14 },
  { x: 236, y: 176, r: 22 },
  { x: 150, y: 222, r: 8 },
  { x: 214, y: 236, r: -28 },
  { x: 190, y: 192, r: 40 },
];

const scallions = [
  [140, 182], [262, 214], [200, 142], [176, 258], [246, 146], [128, 238], [226, 266], [272, 180],
];

/* Rain's own colour, like the soup's: inside the drawing only. */
const RAIN = "#6F93B0";
const CLOUD = "M15 27h27a8 8 0 0 0 .8-16A11.5 11.5 0 0 0 21 11.6 8 8 0 0 0 15 27z";

/** A small raincloud beside the Winter Edition pill. The drops are its only
 *  motion (`.rain-drop`); both kill switches leave them drawn and still. */
function RainCloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 52" aria-hidden focusable="false" className={className}>
      {/* A softer cloud behind, then the front one the rain falls from. */}
      <path
        transform="translate(1 2) scale(0.7)"
        d={CLOUD}
        fill="hsl(var(--cream-2))"
        stroke="hsl(var(--espresso))"
        strokeOpacity="0.45"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        transform="translate(16 8)"
        d={CLOUD}
        fill="hsl(var(--cream-3))"
        stroke="hsl(var(--espresso))"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <g stroke={RAIN} strokeWidth="2.5" strokeLinecap="round">
        {[
          [32, 0],
          [41, 550],
          [50, 250],
          [59, 800],
        ].map(([x, delay]) => (
          <path key={x} className="rain-drop" style={{ animationDelay: `${delay}ms` }} d={`M${x} 40l-2 6`} />
        ))}
      </g>
    </svg>
  );
}

function SoupBowl({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label={label} className="h-full w-full">
      <defs>
        <radialGradient id="ws-soup" cx="45%" cy="40%" r="65%">
          <stop offset="0%" stopColor={SOUP_LIGHT} />
          <stop offset="100%" stopColor={SOUP_DEEP} />
        </radialGradient>
        <radialGradient id="ws-bowl" cx="50%" cy="45%" r="55%">
          <stop offset="80%" stopColor="hsl(var(--cream-3))" />
          <stop offset="100%" stopColor="hsl(var(--cream-2))" />
        </radialGradient>
      </defs>

      {/* Plate and bowl */}
      <circle cx="200" cy="200" r="188" fill="hsl(var(--espresso-deep))" />
      <circle cx="200" cy="200" r="174" fill="none" stroke="hsl(var(--brass))" strokeOpacity="0.35" strokeWidth="1.5" />
      <circle cx="200" cy="206" r="146" fill="hsl(var(--espresso-deep))" opacity="0.6" />
      <circle cx="200" cy="200" r="144" fill="url(#ws-bowl)" />
      <circle cx="200" cy="200" r="122" fill="hsl(var(--cream-2))" />

      {/* Soup */}
      <circle cx="200" cy="200" r="112" fill="url(#ws-soup)" />

      {/* Olive oil: a swirl and a few drops */}
      <path
        d="M200 200c14-4 18 14 6 22-18 12-40-6-34-28 8-28 46-34 66-12 22 24 10 66-24 76"
        fill="none"
        stroke="hsl(var(--brass))"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.85"
      />
      {[[150, 166, 4], [252, 248, 3], [158, 266, 3.5], [270, 160, 2.5]].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="hsl(var(--brass))" opacity="0.9" />
      ))}

      {/* Croutons */}
      {croutons.map(({ x, y, r }, i) => (
        <g key={i} transform={`rotate(${r} ${x} ${y})`}>
          <rect x={x - 11} y={y - 11} width="22" height="22" rx="5" fill={CROUTON} stroke={CROUTON_EDGE} strokeWidth="2" />
          <circle cx={x - 3} cy={y - 2} r="1.4" fill={CROUTON_EDGE} />
          <circle cx={x + 4} cy={y + 3} r="1.2" fill={CROUTON_EDGE} />
        </g>
      ))}

      {/* Green onion rings */}
      {scallions.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i % 3 === 0 ? 6 : 4.5} fill="none" stroke={SCALLION} strokeWidth="3" />
      ))}

      {/* Spoon resting on the rim */}
      <g transform="rotate(-38 200 200)">
        <rect x="192" y="18" width="16" height="96" rx="8" fill="hsl(var(--cream-3))" stroke="hsl(var(--stroke))" strokeWidth="2" />
      </g>

      {/* Steam: the one moving thing, removed by both kill switches. */}
      <g fill="none" stroke="hsl(var(--cream-3))" strokeWidth="5" strokeLinecap="round">
        <path className="steam" style={{ animationDelay: "0ms" }} d="M172 176c-12-16 12-24 0-42s10-26 0-40" opacity="0.5" />
        <path className="steam" style={{ animationDelay: "1200ms" }} d="M206 168c-12-16 12-24 0-42s10-26 0-40" opacity="0.5" />
        <path className="steam" style={{ animationDelay: "2400ms" }} d="M240 180c-12-16 12-24 0-42s10-26 0-40" opacity="0.5" />
      </g>
    </svg>
  );
}

export function WinterSpecial() {
  const item = menuCategories.find((c) => c.id === w.categoryId)?.items.find((i) => i.name === w.itemName);
  // A rename in content/menu.ts hides the band rather than quoting a stale dish.
  if (!item) return null;

  return (
    <Section tone="cream-3" id={w.anchor} ariaLabelledby="winter-heading" className="overflow-hidden">
      {/* Phones and tablets: the pill across the top, the title and description
          beside the bowl, the ingredients, price and button below. From lg: all
          the text in one column, centred against the bowl. */}
      <div
        data-track-area="menu_winter"
        className="relative grid grid-cols-[minmax(0,1fr)_40%] items-center gap-x-4 [grid-template-areas:'tag_tag'_'head_art'_'rest_rest'] sm:gap-x-8 lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_auto_1fr] lg:gap-x-16 lg:[grid-template-areas:'._art'_'tag_art'_'head_art'_'rest_art'_'._art']"
      >
        <Reveal className="mb-6 [grid-area:tag] lg:mb-5">
          {/* A split tag: the news on the solid half, the edition on the outlined half. */}
          <div className="relative inline-flex max-w-full items-center gap-3">
            <p className="inline-flex max-w-full items-stretch overflow-hidden rounded-full border-2 border-espresso">
              <span className="flex items-center gap-2 whitespace-nowrap bg-espresso px-3 py-2 type-sub text-base text-cream sm:px-4 md:px-5 md:text-lg">
                <IconSpark className="h-3.5 w-3.5 shrink-0 text-brass" />
                {w.eyebrow}
              </span>
              <span lang="en" dir="ltr" className="flex items-center whitespace-nowrap px-3 py-2 type-index text-sm font-bold uppercase text-espresso sm:px-4 md:px-5 md:text-base">
                {w.edition}
              </span>
            </p>
            {/* Outside the pill from `sm`; above its end corner on phones, where there's no room beside it. */}
            <RainCloud className="absolute -top-12 end-0 h-12 w-[4.15rem] sm:static sm:h-14 sm:w-[4.85rem] sm:shrink-0" />
          </div>
        </Reveal>

        <Reveal delay={0.06} className="[grid-area:head]">
          <h2 id="winter-heading" className="type-statement text-4xl md:text-5xl lg:text-6xl">
            {item.name}
          </h2>
          <p className="mt-3 max-w-prose-he type-lede text-base text-espresso-soft sm:text-lg md:mt-5 md:text-xl">{w.lede}</p>
        </Reveal>

        <Reveal delay={0.14} className="mt-8 [grid-area:rest]">
          <div className="max-w-md">
            <p className="type-index text-xs text-brass-ink">{w.ingredientsLabel}</p>
            <ul className="mt-3 grid grid-cols-2 border-t border-stroke">
              {w.ingredients.map((ing) => (
                <li key={ing} className="border-b border-stroke py-3 type-sub text-base odd:border-e odd:pe-4 even:ps-4 md:text-lg">
                  {ing}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <p className="flex items-baseline gap-2">
              <span className="type-title text-4xl tabular-nums text-brass-ink md:text-5xl">{item.price}</span>
              <span className="text-sm text-espresso-soft">{w.priceLabel}</span>
            </p>
            <Button as="a" href={w.ctaHref} variant="primary" size="lg" icon={<IconArrow />}>
              {w.cta}
            </Button>
          </div>
        </Reveal>

        {/* The bowl: beside the title on phones, beside all the text from lg. */}
        <div className="relative [grid-area:art]">
          <span
            aria-hidden
            lang="en"
            className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 hidden -translate-y-1/2 select-none text-center type-statement uppercase leading-none text-espresso/[0.05] lg:block lg:text-[11rem] xl:text-[13rem]"
          >
            {w.ghost}
          </span>
          <Reveal distance={32} className="relative mx-auto aspect-square w-full max-w-[18rem] lg:w-[26rem] lg:max-w-none xl:w-[30rem]">
            <SoupBowl label={w.artLabel} />
            <IconSpark className="absolute -top-2 end-[12%] h-3 w-3 text-brass-ink lg:h-4 lg:w-4" />
            <IconSpark className="absolute bottom-[8%] -start-3 hidden h-3 w-3 text-brass-ink/80 sm:block" />
            {/* Static price seal on the plate's edge. */}
            <div
              aria-hidden
              className="absolute -bottom-2 -end-1 grid h-14 w-14 -rotate-[10deg] place-items-center rounded-full sm:h-20 sm:w-20 lg:end-0 lg:h-28 lg:w-28"
            >
              <div className="absolute inset-0 rounded-full bg-espresso shadow-md" />
              <div className="absolute inset-1 rounded-full border border-dashed border-brass/60 sm:inset-1.5" />
              <div className="relative text-center text-cream">
                <span className="block type-title text-base tabular-nums sm:text-xl lg:text-3xl">{item.price}</span>
                <span className="hidden type-index text-[0.6rem] text-brass sm:block">{w.sealLabel}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
