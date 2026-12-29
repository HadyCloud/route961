import { useTranslation } from "react-i18next";
import type { Lang } from "@/i18n";
import {
  ALLERGEN_KEYS,
  ALLERGENS,
  ALLERGENS_NOTE,
  ALLERGENS_TITLE,
  type Allergen,
} from "@/lib/allergens";
import { CATEGORIES } from "@/lib/carte";

function AllergenIcon({ allergen }: { allergen: Allergen }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="size-[1.125rem] shrink-0 text-[color:var(--sand)]"
    >
      <path d={ALLERGENS[allergen].icon} />
    </svg>
  );
}

/** The allergens of a dish, as icons: touching them shows their names. */
export function DishAllergens({ allergens = [] }: { allergens?: Allergen[] }) {
  const { i18n } = useTranslation();
  const lang = i18n.language as Lang;
  if (!allergens.length) return null;
  const names = allergens.map((key) => ALLERGENS[key][lang]).join(", ");
  return (
    <details className="group mt-1">
      <summary
        aria-label={`${ALLERGENS_TITLE[lang]}: ${names}`}
        className="-mx-2.5 flex w-fit cursor-pointer list-none flex-wrap gap-x-3 gap-y-1 px-2.5 py-2 [&::-webkit-details-marker]:hidden"
      >
        {allergens.map((key) => (
          <span key={key} title={ALLERGENS[key][lang]} className="flex items-center gap-1.5">
            <AllergenIcon allergen={key} />
            <span className="hidden text-sm text-[color:var(--cream)]/75 group-open:inline">
              {ALLERGENS[key][lang]}
            </span>
          </span>
        ))}
      </summary>
    </details>
  );
}

const dishes = CATEGORIES.flatMap((c) => c.items);
const used = ALLERGEN_KEYS.filter((key) => dishes.some((d) => d.allergens?.includes(key)));

/** At the end of the menu: what the icons mean. Nothing as long as no dish has any. */
export function AllergenLegend() {
  const { i18n } = useTranslation();
  const lang = i18n.language as Lang;
  if (!used.length) return null;
  return (
    <section className="mt-10 border-t border-[color:var(--line-soft)] pt-6 text-sm text-[color:var(--cream)]/75">
      <h3 className="eyebrow">{ALLERGENS_TITLE[lang]}</h3>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
        {used.map((key) => (
          <li key={key} className="flex items-center gap-2">
            <AllergenIcon allergen={key} />
            {ALLERGENS[key][lang]}
          </li>
        ))}
      </ul>
      <p className="mt-4">{ALLERGENS_NOTE[lang]}</p>
    </section>
  );
}
