import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { SectionHead, Watermark, useReveal, Arch, BUSINESS } from "@/components/brand";
import { SITE_URL } from "@/lib/site";
import { useDetectedLanguage } from "@/i18n";
import { AllergenLegend, DishAllergens } from "@/components/allergens";
import { MenuText } from "@/components/menu-text";
import { CATEGORIES, formatPrice, menuText, photoUrl, pricesOf } from "@/lib/carte";
import type { Category, Item } from "@/lib/carte-schema";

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

const num = (index: number) => String(index + 1).padStart(2, "0");

function CartePage() {
  useDetectedLanguage();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { cat } = Route.useSearch();
  const initial = CATEGORIES.some((c) => c.id === cat) ? (cat as string) : CATEGORIES[0].id;
  const [active, setActive] = useState<string>(initial);
  const current = CATEGORIES.find((c) => c.id === active)!;
  const dishes = current.items;
  const ref = useReveal();
  const priceLabel = (d: Item) => {
    const p = pricesOf(current, d);
    if (!p) return t("carte.priceOnSite");
    if (p.from) return t("carte.from", { price: formatPrice(p.amount) });
    return p.note
      ? `${formatPrice(p.amount, true)} ${menuText(p.note, lang)}`
      : formatPrice(p.amount);
  };

  const Badges = ({ d }: { d: Item }) =>
    d.tags?.length ? (
      <div className="flex flex-wrap gap-2 mb-1.5">
        {d.tags.includes("signature") ? <span className="eyebrow text-[0.6rem] !tracking-[0.25em]">{t("common.signature")}</span> : null}
        {d.tags.includes("new") ? (
          <span className="bg-[color:var(--red)] text-white font-[family-name:var(--font-label)] font-medium text-[0.58rem] uppercase tracking-[0.18em] px-2 py-0.5">
            {t("common.new")}
          </span>
        ) : null}
        {d.tags.includes("vegetarian") ? (
          <span className="border border-[color:var(--line)] text-[color:var(--cream)]/80 font-[family-name:var(--font-label)] font-medium text-[0.58rem] uppercase tracking-[0.18em] px-2 py-0.5">
            {t("carte.filters.vegetarian")}
          </span>
        ) : null}
      </div>
    ) : null;

  return (
    <div ref={ref} className="bg-check">
      {/* Header */}
      <section className="has-wm pt-14 pb-10 px-5 sm:px-8 text-center hairline-b">
        <Watermark pos="start" />
        <SectionHead
          eyebrow={t("carte.header.eyebrow")}
          title={<>{t("carte.header.titlePre")}<em>{t("carte.header.titleEm")}</em></>}
        />
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href={BUSINESS.deliveryUrl} target="_blank" rel="noreferrer" className="btn btn-red">{t("nav.order")}</a>
          <a href={BUSINESS.googleReviewUrl} target="_blank" rel="noreferrer" className="btn btn-outline">{t("common.reviewButton")}</a>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-10">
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
                  <img src={photoUrl(c.site.photo)} alt="" loading="lazy" />
                </div>
                <span className="cat-label font-[family-name:var(--font-label)] font-medium uppercase tracking-[0.12em] text-[0.6rem] text-[color:var(--cream)]/75 text-center leading-tight">
                  <MenuText text={c.name} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid md:grid-cols-[260px_1fr] gap-10 lg:gap-16 mt-10 md:mt-0">
          {/* Desktop rail */}
          <aside className="hidden md:block sticky top-28 self-start" role="tablist" aria-label={t("carte.categoriesLabel")}>
            <ul className="flex flex-col gap-3">
              {CATEGORIES.map((c, i) => {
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
                        <img src={photoUrl(c.site.photo)} alt="" loading="lazy" />
                      </div>
                      <div>
                        <div className="font-[family-name:var(--font-display)] font-semibold text-[color:var(--sand)] text-sm tracking-[0.12em]" dir="ltr">{num(i)}<span className="opacity-50"> / 0{CATEGORIES.length}</span></div>
                        <div className="cat-label display text-2xl text-[color:var(--cream)] group-hover:text-white transition-colors">
                          <MenuText text={c.name} />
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
            <div className="flex items-center gap-4">
              <span className="num-chip text-base self-center">{num(CATEGORIES.indexOf(current))}</span>
              <h2 className="display text-5xl sm:text-6xl text-[color:var(--cream)]"><MenuText text={current.name} /></h2>
            </div>

            {current.photos !== false ? (
              <div className="mt-8 grid sm:grid-cols-2 gap-x-10 gap-y-10">
                {dishes.map((d) => (
                  <article key={d.id} className="rise flex gap-5 items-start">
                    <div className="w-24 sm:w-28 shrink-0">
                      {d.photo ? (
                        <Arch src={photoUrl(d.photo.small)} alt={menuText(d.name, lang)} className="aspect-[3/4]" thin />
                      ) : (
                        <div className="arch-thin photo-ph aspect-[3/4]" aria-hidden>
                          <span>’961</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 pt-1">
                      <Badges d={d} />
                      <div className="leader">
                        <span className="dish display text-2xl leading-tight"><MenuText text={d.name} /></span>
                        <span className="dots" aria-hidden />
                        <span className={`price ${d.prices.length ? "" : "!font-[family-name:var(--font-label)] !text-xs !tracking-[0.12em] uppercase"}`} dir="auto">
                          {priceLabel(d)}
                        </span>
                      </div>
                      {d.description ? <p className="mt-2 text-[color:var(--cream)]/75 text-[0.95rem]"><MenuText text={d.description} /></p> : null}
                      <DishAllergens allergens={d.allergens} />
                      <Options category={current} d={d} />
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-8 grid sm:grid-cols-2 gap-x-14 gap-y-6">
                {dishes.map((d) => (
                  <div key={d.id} className="rise">
                    <div className="leader">
                      <span className="dish display text-2xl"><MenuText text={d.name} /></span>
                      <span className="dots" aria-hidden />
                      <span className="price" dir="ltr">{priceLabel(d)}</span>
                    </div>
                    {d.description ? <p className="mt-1 text-[color:var(--cream)]/65 text-sm"><MenuText text={d.description} /></p> : null}
                    <DishAllergens allergens={d.allergens} />
                    <Options category={current} d={d} />
                  </div>
                ))}
              </div>
            )}

            {current.note ? (
              <p className="mt-10 text-sm text-[color:var(--sand)]">
                <MenuText text={current.note} />
              </p>
            ) : null}

            <AllergenLegend />
            <p className="mt-10 text-xs text-[color:var(--cream)]/55 border-t border-[color:var(--line-soft)] pt-6 leading-relaxed">
              {t("carte.legal")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

/** The other prices of a dish, then what can be added to it. */
function Options({ category, d }: { category: Category; d: Item }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { sizes, others } = pricesOf(category, d) ?? { sizes: [], others: [] };
  return (
    <>
      {sizes.length ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {sizes.map(({ label, amount }) => (
            <span
              key={label?.fr}
              className="inline-flex items-center gap-2 border border-[color:var(--line)] px-2.5 py-1"
              dir="ltr"
            >
              <span className="font-[family-name:var(--font-label)] font-medium text-[0.62rem] uppercase tracking-[0.14em] text-[color:var(--cream)]/80">
                {label && menuText(label, lang)}
              </span>
              <span className="font-[family-name:var(--font-display)] font-medium text-[color:var(--sand)]">
                {formatPrice(amount)}
              </span>
            </span>
          ))}
        </div>
      ) : null}
      {others.map(({ label, amount }) => (
        <div
          key={label?.fr}
          className="mt-3 inline-flex items-center gap-2 border border-[color:var(--line)] px-2.5 py-1"
        >
          <span className="font-[family-name:var(--font-label)] font-medium text-[0.6rem] uppercase tracking-[0.18em] text-[color:var(--cream)]/80">
            {label && menuText(label, lang)}
          </span>
          <span
            className="font-[family-name:var(--font-display)] font-medium text-[color:var(--sand)]"
            dir="ltr"
          >
            {formatPrice(amount)}
          </span>
        </div>
      ))}
      {d.addons?.length ? (
        <p className="mt-3 text-[color:var(--cream)]/75 text-sm">
          {t("carte.extras")}{" "}
          {d.addons.map((a, i) => (
            <span key={a.name.fr}>
              {i ? " · " : ""}
              <MenuText text={a.name} />{" "}
              <span className="whitespace-nowrap text-[color:var(--sand)]" dir="ltr">
                +{formatPrice(a.amount)}
              </span>
            </span>
          ))}
        </p>
      ) : null}
    </>
  );
}
