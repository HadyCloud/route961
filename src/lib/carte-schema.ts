import { existsSync, readFileSync } from "node:fs";
import { z } from "zod";
import { ALLERGEN_KEYS } from "./allergens";

/**
 * Format of content/carte.json, the menu. The restaurateur edits it in Locabey Editor (repo
 * HadyCloud/locabey-editor, which owns the format): each publication there is a commit here.
 * Used by vite.config.ts only: pages import its types, nothing of this file goes to the browser.
 */

const text = z.object({
  fr: z.string().min(1),
  en: z.string().min(1).optional(),
  ar: z.string().min(1).optional(),
  /** Languages whose translation is the one of a former French text: the French is shown instead. */
  stale: z.array(z.string()).optional(),
});

/** In cents. */
const amount = z.number().int().positive();

/** One sent from Locabey Editor, or one of ours: the names photoUrl() of carte.ts looks for. */
const photo = z
  .string()
  .regex(/^(public\/|src\/assets\/img\/(cat|dish)-[^/]+\.webp$)/)
  .refine((path) => existsSync(path), "no such file");

const item = z.object({
  id: z.string().min(1),
  name: text,
  description: text.optional(),
  /** None: "Prix en boutique". */
  prices: z.array(z.object({ label: text.optional(), amount })),
  addons: z.array(z.object({ name: text, amount })).optional(),
  tags: z.array(z.enum(["signature", "new", "vegetarian"])).optional(),
  allergens: z.array(z.enum(ALLERGEN_KEYS)).optional(),
  photo: z.object({ small: photo, large: photo }).optional(),
  /** Sold out: not shown. */
  hidden: z.boolean().optional(),
  /** Also on the home page: the restaurateur can neither hide nor delete it. */
  featured: z.boolean().optional(),
});

const category = z.object({
  id: z.string().min(1),
  name: text,
  /** A sentence that holds for all its dishes. */
  note: text.optional(),
  /** false: a plain list, without photos. */
  photos: z.boolean().optional(),
  /** The usual prices of a dish. The first one is shown without its name: "Seul", then "En menu". */
  priceLabels: z.array(text).optional(),
  site: z.object({ photo }),
  items: z.array(item),
});

const menu = z
  .object({ version: z.literal(1), categories: z.array(category).min(1) })
  .superRefine(({ categories }, ctx) => {
    const items = categories.flatMap((c) => c.items);
    const ids = items.map((i) => i.id);
    const twice = ids.find((id, i) => ids.indexOf(id) !== i);
    if (twice) ctx.addIssue({ code: "custom", message: `two dishes have the id "${twice}"` });
    const openWings = items.find((i) => i.id === "open-wings");
    if (!openWings?.prices.length || openWings.hidden)
      ctx.addIssue({ code: "custom", message: `the home page shows the price of "open-wings"` });
  });

export type Text = z.infer<typeof text>;
export type Item = z.infer<typeof item>;
export type Category = z.infer<typeof category>;
export type Menu = z.infer<typeof menu>;

/** Throws when the file is not valid. */
export const checkCarte = () => menu.parse(JSON.parse(readFileSync("content/carte.json", "utf8")));
