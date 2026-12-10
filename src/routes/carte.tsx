import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Ornament, SectionHead, useReveal, Arch, BUSINESS } from "@/components/brand";
import { SITE_URL } from "@/lib/site";
import { useDetectedLanguage } from "@/i18n";
import catSandwichs from "@/assets/img/cat-sandwichs.webp";
import catBurgers from "@/assets/img/cat-burgers.webp";
import catWings from "@/assets/img/cat-wings.webp";
import catFalafel from "@/assets/img/cat-falafel.webp";
import catCotes from "@/assets/img/cat-cotes.webp";
import dishShawarma from "@/assets/img/dish-shawarma.webp";
import dishSandwichXl from "@/assets/img/dish-sandwich-xl.webp";
import dishBurger961 from "@/assets/img/dish-burger-961.webp";
import dishDoublePatty from "@/assets/img/dish-double-patty.webp";
import dishWings from "@/assets/img/dish-wings.webp";
import dishFalafel from "@/assets/img/dish-falafel.webp";
import dishHommos from "@/assets/img/dish-hommos.webp";
import dishAssietteTaouk from "@/assets/img/dish-assiette-taouk.webp";

export const Route = createFileRoute("/carte")({
  validateSearch: (search: Record<string, unknown>): { cat?: string } => ({
    cat: typeof search.cat === "string" ? search.cat : undefined,
  }),
  head: () => ({
    meta: [
      { title: "La Carte, Route 961, street food libanaise à Lille" },
      { name: "description", content: "Shawarma, shish taouk, wraps, burgers, wings, falafels et hommos. Menus avec frites, sauce et boisson. Sur place, à emporter ou en livraison." },
      { property: "og:title", content: "La Carte, Route 961" },
      { property: "og:description", content: "Sandwichs libanais, burgers, wings et mezzés, avec la sauce signature faite maison." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/carte` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/carte` }],
  }),
  component: CartePage,
});

/**
 * Prices: read on the restaurant's delivery pages (Deliveroo / Uber Eats) on 2026-12-10.
 * TO CONFIRM in store (see CONTENT_TO_CONFIRM.md). `price: null` = not published yet.
 */
type Dish = {
  key: string;
  price: string | null;
  menu?: string;
  sizes?: [string, string][];
  img?: string;
  signature?: boolean;
  isNew?: boolean;
  vegetarian?: boolean;
};
type Category = { id: string; roman: string; kind: "food" | "list"; img: string; dishes: Dish[]; noteKey?: string };

const CATEGORIES: Category[] = [
  {
    id: "sandwichs",
    roman: "I.",
    kind: "food",
    img: catSandwichs,
    dishes: [
      { key: "shawarma", price: "10,50 €", menu: "14,50 €", img: dishShawarma, signature: true },
      { key: "shishTaouk", price: "10,50 €", menu: "14,50 €" },
      { key: "caesar", price: "9,50 €", menu: "13,90 €" },
      { key: "veggy", price: "8,50 €", menu: "11,90 €", vegetarian: true },
      { key: "king961", price: null, isNew: true },
      { key: "sandwichXl", price: null, img: dishSandwichXl, isNew: true },
    ],
    noteKey: "menu",
  },
  {
    id: "burgers",
    roman: "II.",
    kind: "food",
    img: catBurgers,
    dishes: [
      { key: "burger961", price: "11,50 €", menu: "15,90 €", img: dishBurger961, signature: true },
      { key: "libanais", price: "11,50 €", menu: "15,90 €" },
      { key: "doublePatty", price: null, img: dishDoublePatty, isNew: true },
    ],
    noteKey: "menu",
  },
  {
    id: "wings",
    roman: "III.",
    kind: "food",
    img: catWings,
    dishes: [
      {
        key: "wings961",
        price: "10,90 €",
        sizes: [["8 pcs", "10,90 €"], ["10 pcs", "12,90 €"], ["12 pcs", "14,90 €"]],
        img: dishWings,
        signature: true,
      },
      { key: "openWings", price: "18 € / pers." },
    ],
    noteKey: "wings",
  },
  {
    id: "falafel",
    roman: "IV.",
    kind: "food",
    img: catFalafel,
    dishes: [
      { key: "falafel", price: "7,50 €", img: dishFalafel, vegetarian: true },
      { key: "hommos", price: null, img: dishHommos, vegetarian: true },
      { key: "assietteTaouk", price: null, img: dishAssietteTaouk, isNew: true },
    ],
  },
  {
    id: "cotes",
    roman: "V.",
    kind: "list",
    img: catCotes,
    dishes: [
      { key: "frites", price: "3,90 €", vegetarian: true },
      { key: "canette", price: "3,00 €", vegetarian: true },
      { key: "eau", price: "2,50 €", vegetarian: true },
    ],
  },
];

function CartePage() {
  useDetectedLanguage();
  const { t } = useTranslation();
  const { cat } = Route.useSearch();
  const initial = CATEGORIES.some((c) => c.id === cat) ? (cat as string) : CATEGORIES[0].id;
  const [active, setActive] = useState<string>(initial);
  const [veggieOnly, setVeggieOnly] = useState(false);
  const current = CATEGORIES.find((c) => c.id === active)!;
  const dishes = current.dishes.filter((d) => !veggieOnly || d.vegetarian);
  const ref = useReveal();
  const dishName = (categoryId: string, key: string) => t(`carte.dishes.${categoryId}.${key}.name`);
  const dishDesc = (categoryId: string, key: string) => t(`carte.dishes.${categoryId}.${key}.desc`, { defaultValue: "" });
  const priceLabel = (d: Dish) =>
    d.price === null ? t("carte.priceOnSite") : d.sizes ? t("carte.from", { price: d.price }) : d.price;

  const Badges = ({ d }: { d: Dish }) =>
    d.signature || d.isNew || d.vegetarian ? (
      <div className="flex flex-wrap gap-2 mb-1.5">
        {d.signature ? <span className="eyebrow text-[0.6rem] !tracking-[0.25em]">{t("common.signature")}</span> : null}
        {d.isNew ? (
          <span className="bg-[color:var(--red)] text-white font-[family-name:var(--font-label)] font-medium text-[0.58rem] uppercase tracking-[0.18em] px-2 py-0.5">
            {t("common.new")}
          </span>
        ) : null}
        {d.vegetarian ? (
          <span className="border border-[color:var(--line)] text-[color:var(--cream)]/80 font-[family-name:var(--font-label)] font-medium text-[0.58rem] uppercase tracking-[0.18em] px-2 py-0.5">
            {t("carte.filters.vegetarian")}
          </span>
        ) : null}
      </div>
    ) : null;

  return (
    <div ref={ref} className="bg-check">
      {/* Header */}
      <section className="pt-20 pb-16 px-5 sm:px-8 text-center hairline-b">
        <SectionHead
          eyebrow={t("carte.header.eyebrow")}
          title={<>{t("carte.header.titlePre")}<em>{t("carte.header.titleEm")}</em></>}
        >
          <p>{t("carte.header.subtitle")}</p>
        </SectionHead>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href={BUSINESS.deliveryUrl} target="_blank" rel="noreferrer" className="btn btn-red">{t("nav.order")}</a>
          <a href={BUSINESS.googleReviewUrl} target="_blank" rel="noreferrer" className="btn btn-outline">{t("common.reviewButton")}</a>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
        {/* Mobile photo scroller, sticky so it stays reachable while the dishes scroll */}
        <div
          className="md:hidden sticky top-[70px] z-30 -mx-5 px-5 py-3 flex gap-3 overflow-x-auto bg-[color:var(--wine)] hairline-b"
          role="tablist"
          aria-label={t("carte.categoriesLabel")}
        >
          {CATEGORIES.map((c) => {
            const isActive = c.id === active;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(c.id)}
                className={`flex flex-col items-center gap-2 w-[76px] shrink-0 rounded-md px-1.5 py-2 border transition-colors duration-300 ${
                  isActive ? "cat-active border-[color:var(--cream)] bg-[color:var(--sand-15)]" : "border-transparent"
                }`}
              >
                <div className="cat-circle !w-14 !h-14">
                  <img src={c.img} alt="" loading="lazy" />
                </div>
                <span className="cat-label font-[family-name:var(--font-label)] font-medium uppercase tracking-[0.12em] text-[0.6rem] text-[color:var(--cream)]/75 text-center leading-tight">
                  {t(`carte.categoryLabels.${c.id}`)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid md:grid-cols-[260px_1fr] gap-10 lg:gap-16 mt-10 md:mt-0">
          {/* Desktop rail */}
          <aside className="hidden md:block sticky top-28 self-start" role="tablist" aria-label={t("carte.categoriesLabel")}>
            <ul className="flex flex-col gap-3">
              {CATEGORIES.map((c) => {
                const isActive = c.id === active;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActive(c.id)}
                      className={`flex items-center gap-4 group text-start w-full rounded-md px-4 py-3 border transition-colors duration-300 ${
                        isActive
                          ? "cat-active border-[color:var(--cream)] bg-[color:var(--sand-15)]"
                          : "border-transparent hover:border-[color:var(--line)]"
                      }`}
                    >
                      <div className="cat-circle">
                        <img src={c.img} alt="" loading="lazy" />
                      </div>
                      <div>
                        <div className="font-[family-name:var(--font-display)] text-[color:var(--sand)] text-sm tracking-[0.15em]">{c.roman}</div>
                        <div className="cat-label display text-2xl text-[color:var(--cream)] group-hover:text-white transition-colors">
                          {t(`carte.categoryLabels.${c.id}`)}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Content */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-4">
                <span className="font-[family-name:var(--font-display)] text-[color:var(--sand)] text-lg tracking-[0.15em]">{current.roman}</span>
                <h2 className="display text-5xl sm:text-6xl text-[color:var(--cream)]">{t(`carte.categoryLabels.${current.id}`)}</h2>
              </div>
              <button
                type="button"
                onClick={() => setVeggieOnly((v) => !v)}
                aria-pressed={veggieOnly}
                className={`rounded-full border px-3 py-1.5 font-[family-name:var(--font-label)] font-medium text-[0.62rem] uppercase tracking-[0.14em] transition-colors ${
                  veggieOnly
                    ? "border-[color:var(--cream)] bg-[color:var(--sand-15)] text-white"
                    : "border-[color:var(--line)] text-[color:var(--cream)]/75 hover:border-[color:var(--cream)]"
                }`}
              >
                {t("carte.filters.vegetarian")}
              </button>
            </div>
            <Ornament className="mt-6 justify-start" />

            {dishes.length === 0 ? (
              <p className="mt-12 text-[color:var(--cream)]/65">{t("carte.empty.filtered")}</p>
            ) : current.kind === "food" ? (
              <div className="mt-12 grid sm:grid-cols-2 gap-x-10 gap-y-12">
                {dishes.map((d) => {
                  const name = dishName(current.id, d.key);
                  const desc = dishDesc(current.id, d.key);
                  return (
                    <article key={d.key} className="rise flex gap-5 items-start">
                      {d.img ? (
                        <div className="w-24 sm:w-28 shrink-0">
                          <Arch src={d.img} alt={name} className="aspect-[3/4]" thin />
                        </div>
                      ) : null}
                      <div className="flex-1 min-w-0 pt-1">
                        <Badges d={d} />
                        <div className="leader">
                          <span className="dish display text-2xl leading-tight">{name}</span>
                          <span className="dots" aria-hidden />
                          <span className={`price ${d.price ? "" : "!font-[family-name:var(--font-label)] !text-xs !tracking-[0.12em] uppercase"}`} dir="auto">
                            {priceLabel(d)}
                          </span>
                        </div>
                        {desc ? <p className="mt-2 text-[color:var(--cream)]/75 text-[0.95rem]">{desc}</p> : null}
                        {d.sizes ? (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {d.sizes.map(([k, v]) => (
                              <span key={k} className="inline-flex items-center gap-2 border border-[color:var(--line)] px-2.5 py-1" dir="ltr">
                                <span className="font-[family-name:var(--font-label)] font-medium text-[0.62rem] uppercase tracking-[0.14em] text-[color:var(--cream)]/80">{k}</span>
                                <span className="font-[family-name:var(--font-display)] font-medium text-[color:var(--sand)]">{v}</span>
                              </span>
                            ))}
                          </div>
                        ) : null}
                        {d.menu ? (
                          <div className="mt-3 inline-flex items-center gap-2 border border-[color:var(--line)] px-2.5 py-1">
                            <span className="font-[family-name:var(--font-label)] font-medium text-[0.6rem] uppercase tracking-[0.18em] text-[color:var(--cream)]/80">{t("carte.menuLabel")}</span>
                            <span className="font-[family-name:var(--font-display)] font-medium text-[color:var(--sand)]" dir="ltr">{d.menu}</span>
                          </div>
                        ) : null}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="mt-12 grid sm:grid-cols-2 gap-x-14 gap-y-6">
                {dishes.map((d) => {
                  const name = dishName(current.id, d.key);
                  const desc = dishDesc(current.id, d.key);
                  return (
                    <div key={d.key} className="rise">
                      <div className="leader">
                        <span className="dish display text-2xl">{name}</span>
                        <span className="dots" aria-hidden />
                        <span className="price" dir="ltr">{priceLabel(d)}</span>
                      </div>
                      {desc ? <p className="mt-1 text-[color:var(--cream)]/65 text-sm">{desc}</p> : null}
                    </div>
                  );
                })}
              </div>
            )}

            {current.noteKey ? (
              <p className="mt-10 text-sm text-[color:var(--sand)]">{t(`carte.notes.${current.noteKey}`)}</p>
            ) : null}

            <p className="mt-16 text-xs text-[color:var(--cream)]/55 border-t border-[color:var(--line-soft)] pt-6 leading-relaxed">
              {t("carte.legal")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
