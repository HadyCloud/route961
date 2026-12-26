import carte from "../../content/carte.json";
import type { Category, Item, Menu, Text } from "./carte-schema";

const menu = carte as Menu;

/** What the pages show: no sold-out dish, and no category without dishes. */
export const CATEGORIES: Category[] = menu.categories
  .map((c) => ({ ...c, items: c.items.filter((i) => !i.hidden) }))
  .filter((c) => c.items.length > 0);

/** Price of the Open Wings nights, in cents: the home page shows it too. */
export const OPEN_WINGS_PRICE =
  CATEGORIES.flatMap((c) => c.items).find((i) => i.id === "open-wings")?.prices[0]?.amount ?? 0;

/** The text in this language, or undefined when its translation is missing or out of date. */
export function translation(text: Text, lang: string): string | undefined {
  const value = lang === "fr" || lang === "en" || lang === "ar" ? text[lang] : undefined;
  return text.stale?.includes(lang) ? undefined : value;
}

export const menuText = (text: Text, lang: string) => translation(text, lang) ?? text.fr;

/** 1050 → "10,50". `short` leaves out the zeros: 1800 → "18". */
export const formatAmount = (cents: number, short = false) =>
  (cents / 100).toFixed(short && cents % 100 === 0 ? 0 : 2).replace(".", ",");

export const formatPrice = (cents: number, short = false) => `${formatAmount(cents, short)} €`;

/**
 * How the prices of a dish read: one main price, then the other ones in boxes. Null when it is not published.
 * - The category has usual prices ("Seul", "En menu"): the first one is the main price, without its name.
 * - Several sizes: "dès" the lowest one, then all of them.
 */
export function pricesOf(category: Category, { prices }: Item) {
  const [first, ...others] = prices;
  if (!first) return null;
  const usual = category.priceLabels?.[0]?.fr;
  if (!usual && others.length) {
    return {
      from: true,
      amount: Math.min(...prices.map((p) => p.amount)),
      sizes: prices,
      others: [],
    };
  }
  const note = first.label?.fr === usual ? undefined : first.label;
  return { from: false, amount: first.amount, note, sizes: [], others };
}

const photos = import.meta.glob<string>("../assets/img/{cat,dish}-*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

/** Address of a photo of content/carte.json: one sent from Locabey Editor (public/carte-photos), or one of ours. */
export const photoUrl = (path: string) =>
  path.startsWith("public/") ? path.slice("public".length) : photos[path.replace(/^src/, "..")];
