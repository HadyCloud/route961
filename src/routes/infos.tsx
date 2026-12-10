import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Arch, SectionHead, Watermark, BUSINESS, FindUs, useReveal } from "@/components/brand";
import { SITE_URL } from "@/lib/site";
import { useDetectedLanguage } from "@/i18n";
import storyPartage from "@/assets/img/story-partage.webp";
import ig1 from "@/assets/img/ig-1.webp";
import ig2 from "@/assets/img/ig-2.webp";
import ig3 from "@/assets/img/ig-3.webp";
import ig4 from "@/assets/img/ig-4.webp";
import ig5 from "@/assets/img/ig-5.webp";
import ig6 from "@/assets/img/ig-6.webp";
import ig7 from "@/assets/img/ig-7.webp";
import ig8 from "@/assets/img/ig-8.webp";

export const Route = createFileRoute("/infos")({
  head: () => ({
    meta: [
      { title: "Infos pratiques, Route 961, Lille Gambetta" },
      { name: "description", content: "Adresse, horaires, livraison et contact de Route 961, 40 place de la Nouvelle Aventure, 59000 Lille, à deux pas du métro Gambetta." },
      { property: "og:title", content: "Infos pratiques, Route 961" },
      { property: "og:description", content: "Nous trouver, nous appeler, nous suivre : la street food libanaise de la place de la Nouvelle Aventure." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/infos` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/infos` }],
  }),
  component: InfosPage,
});

// The restaurant's own Instagram posts (@route961.fr), square crops.
const IG_MEDIA = [ig1, ig2, ig3, ig4, ig5, ig6, ig7, ig8];

function InfosPage() {
  useDetectedLanguage();
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <div ref={ref} className="bg-check">
      {/* Nous trouver */}
      <h1 className="sr-only">Route 961, {t("nav.infos")}</h1>
      <FindUs className="!border-t-0 find-nohead" />

      {/* À propos */}
      <section className="py-14 sm:py-20 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-14 md:gap-24 items-center">
          <div className="rise">
            <Arch src={storyPartage} alt={t("infos.about.imageAlt")} className="aspect-[4/5] max-w-md mx-auto" />
          </div>
          <div className="rise">
            <div className="eyebrow">{t("infos.about.eyebrow")}</div>
            <h2 className="display mt-4 text-5xl sm:text-6xl text-[color:var(--cream)]">
              {t("infos.about.titlePre")}<em>{t("infos.about.titleEm")}</em>
            </h2>
            <div className="mt-6 space-y-4 text-[color:var(--cream)]/85 leading-relaxed">
              <p>{t("infos.about.p1")}</p>
              <p>{t("infos.about.p2")}</p>
              <p className="font-[family-name:var(--font-script)] text-3xl text-[color:var(--sand)] leading-tight">{t("infos.about.quote")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="has-wm py-14 sm:py-20 px-5 sm:px-8 bg-check-deep hairline hairline-b">
        <Watermark pos="start" />
        <SectionHead
          eyebrow={`Instagram · ${BUSINESS.instagram}`}
          title={<>{t("infos.instagram.titlePre")}<em>{t("infos.instagram.titleEm")}</em></>}
        >
          <p>{t("infos.instagram.subtitle")}</p>
        </SectionHead>
        <div className="mx-auto max-w-6xl mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {IG_MEDIA.map((src, i) => (
            <a
              key={src}
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="block group aspect-square overflow-hidden border border-[color:var(--line)] hover:border-[color:var(--cream)] transition-colors"
              aria-label={t("infos.instagram.postAlt", { n: i + 1 })}
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </a>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <a href={BUSINESS.instagramUrl} target="_blank" rel="noreferrer" className="btn btn-outline">{t("infos.instagram.follow")}</a>
        </div>
      </section>

    </div>
  );
}
