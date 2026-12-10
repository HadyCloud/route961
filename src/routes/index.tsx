import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arch, Ornament, SectionHead, Stars, BUSINESS, OpenStatus, HoursTable, Wordmark, useReveal } from "@/components/brand";
import { REVIEWS } from "@/data/reviews";
import { SITE_URL } from "@/lib/site";
import { useDetectedLanguage } from "@/i18n";
import heroBurger from "@/assets/img/hero-burger.webp";
import heroWrap from "@/assets/img/hero-wrap.webp";
import heroWings from "@/assets/img/hero-wings.webp";
import sigShawarma from "@/assets/img/sig-shawarma.webp";
import sigBurger from "@/assets/img/sig-burger.webp";
import sigWings from "@/assets/img/sig-wings.webp";
import storyWraps from "@/assets/img/story-wraps.webp";
import cravSandwichs from "@/assets/img/crav-sandwichs.webp";
import cravBurgers from "@/assets/img/crav-burgers.webp";
import cravWings from "@/assets/img/crav-wings.webp";
import cravFalafel from "@/assets/img/crav-falafel.webp";
import openWings from "@/assets/img/open-wings.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Route 961, street food libanaise à Lille, à deux pas du métro Gambetta" },
      { name: "description", content: "Shawarma, shish taouk, burgers, wings et falafels, avec une sauce signature faite maison. Noté 4,9/5 sur 110 avis Google. 40 place de la Nouvelle Aventure, Lille." },
      { property: "og:title", content: "Route 961, destination Liban, à Lille" },
      { property: "og:description", content: "La street food libanaise de la place de la Nouvelle Aventure : shawarma, shish taouk, burgers et wings, sauce maison signature." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
  component: Index,
});

const HERO_SLIDES = [
  { src: heroBurger, pos: "50% 55%", key: "burger" },
  { src: heroWrap, pos: "48% 50%", key: "wrap" },
  { src: heroWings, pos: "50% 50%", key: "wings" },
];

const CRAVINGS = [
  { n: "I", img: cravSandwichs, key: "sandwichs" },
  { n: "II", img: cravBurgers, key: "burgers" },
  { n: "III", img: cravWings, key: "wings" },
  { n: "IV", img: cravFalafel, key: "falafel" },
];

const SIGNATURE_DISHES = [
  { img: sigShawarma, categoryId: "sandwichs", dishKey: "shawarma", price: "10,50 €", startRotate: -6 },
  { img: sigBurger, categoryId: "burgers", dishKey: "burger961", price: "11,50 €", startRotate: 0 },
  { img: sigWings, categoryId: "wings", dishKey: "wings961", price: "8 pcs · 10,90 €", startRotate: 6 },
];

function HeroSlides() {
  const { t } = useTranslation();
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIdx((i) => (i + 1) % HERO_SLIDES.length), 6000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="absolute inset-0" aria-hidden={false}>
      {HERO_SLIDES.map((s, i) => (
        <div key={s.key} className={`hero-slide ${i === idx ? "on" : ""}`}>
          <img
            src={s.src}
            alt={i === 0 ? t("home.hero.imageAlt") : ""}
            style={{ objectPosition: s.pos }}
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "auto"}
            decoding="async"
          />
        </div>
      ))}
    </div>
  );
}

function ReviewCard({ name, body, lang }: { name: string; body: string; lang: string }) {
  return (
    <figure className="w-[250px] sm:w-[380px] shrink-0 border-t border-b border-[color:var(--ink)]/15 py-7 px-2" dir="auto">
      <Stars className="text-[color:var(--red)]" />
      <blockquote lang={lang} className="mt-3 text-[1.05rem] sm:text-lg text-[color:var(--ink)] leading-snug line-clamp-4 font-normal">
        « {body} »
      </blockquote>
      <figcaption className="mt-4 eyebrow !text-[color:var(--red)] !tracking-[0.25em]">{name} · Google</figcaption>
    </figure>
  );
}

function Index() {
  useDetectedLanguage();
  const { t } = useTranslation();
  const ref = useReveal();
  const sigRef = useRef<HTMLElement | null>(null);
  const half = Math.ceil(REVIEWS.length / 2);
  const rowA = REVIEWS.slice(0, half);
  const rowB = REVIEWS.slice(half);

  useEffect(() => {
    if (!sigRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    // Below `sm` the section is not pinned, so only scrub the reveal where the pin applies.
    const mm = gsap.matchMedia();
    mm.add("(min-width: 640px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const dishes = gsap.utils.toArray<HTMLElement>(".sig-dish-arch");
        dishes.forEach((el, i) => {
          gsap.set(el, { opacity: 0, scale: 0.72, rotate: SIGNATURE_DISHES[i]?.startRotate ?? 0, transformOrigin: "50% 60%" });
        });
        gsap.set(".sig-glow", { opacity: 0 });
        gsap
          .timeline({ scrollTrigger: { trigger: sigRef.current, start: "top top", end: "bottom bottom", scrub: 0.35 } })
          .to(".sig-glow", { opacity: 1, duration: 0.3 })
          .to(dishes, { opacity: 1, scale: 1, rotate: 0, duration: 0.8, stagger: 0.2, ease: "power2.out" }, "<");
      }, sigRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="bg-check">
      {/* ---------- HERO ---------- */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <HeroSlides />
        <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--wine-deep)]/85 via-[color:var(--wine-deep)]/55 to-[color:var(--wine-deep)]/92" />
        {/* inner cream frames */}
        <div className="absolute inset-4 sm:inset-8 border border-[color:var(--cream)]/40 pointer-events-none" />
        <div className="absolute inset-6 sm:inset-10 border border-[color:var(--cream)]/15 pointer-events-none" />

        <div className="relative z-10 text-center px-6 max-w-4xl py-24">
          <div className="eyebrow eyebrow-ruled">{t("home.hero.eyebrow")}</div>
          <h1 className="mt-7 flex justify-center">
            <span className="sr-only">Route 961, </span>
            <Wordmark className="text-[5.2rem] sm:text-[8rem] md:text-[9.5rem] !items-center" tag={false} />
          </h1>
          <div className="mt-4 font-[family-name:var(--font-script)] text-[2.1rem] sm:text-[2.8rem] text-[color:var(--sand)] leading-none">
            {t("home.hero.script")}
          </div>
          <Ornament className="mt-7" />
          <p className="mt-6 text-lg sm:text-xl text-[color:var(--cream)]/90 max-w-xl mx-auto">
            {t("home.hero.subtitle")}
          </p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <Link to="/carte" className="btn btn-red">{t("home.hero.ctaMenu")}</Link>
            <a href={BUSINESS.deliveryUrl} target="_blank" rel="noreferrer" className="btn btn-outline">{t("home.hero.ctaOrder")}</a>
          </div>
        </div>

        <div className="absolute bottom-7 sm:bottom-12 left-0 right-0 flex justify-center px-6">
          <OpenStatus />
        </div>
      </section>

      {/* ---------- LA MAISON ---------- */}
      <section className="py-24 sm:py-32 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-14 md:gap-24 items-center">
          <div className="rise order-2 md:order-1">
            <div className="eyebrow">{t("home.maison.eyebrow")}</div>
            <h2 className="display mt-4 text-5xl sm:text-6xl text-[color:var(--cream)]">
              {t("home.maison.title1")}<br /><em>{t("home.maison.title2")}</em>
            </h2>
            <Ornament className="mt-6 justify-start" />
            <div className="mt-6 space-y-4 text-[color:var(--cream)]/85 leading-relaxed">
              <p>{t("home.maison.p1")}</p>
              <p>{t("home.maison.p2")}</p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link to="/infos" className="btn btn-red">{t("home.maison.cta")}</Link>
              <span className="eyebrow">{t("home.maison.aside")}</span>
            </div>
          </div>
          <div className="rise order-1 md:order-2 relative">
            <Arch src={storyWraps} alt={t("home.maison.imageAlt")} className="aspect-[4/5] max-w-md mx-auto" />
            {/* rating badge */}
            <div className="absolute -bottom-6 start-0 sm:start-6 bg-[color:var(--wine-deep)] border border-[color:var(--cream)] px-5 py-4 shadow-2xl">
              <div className="flex items-center gap-3">
                <Stars className="text-[color:var(--sand)]" />
                <div className="text-start">
                  <div className="font-[family-name:var(--font-display)] font-semibold text-2xl text-white leading-none" dir="ltr">
                    {BUSINESS.rating}<span className="text-[color:var(--cream)]/60 text-lg">/5</span>
                  </div>
                  <div className="eyebrow text-[0.6rem] mt-1 !tracking-[0.2em]">{BUSINESS.reviewCount} {t("common.reviewsSuffix")}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- LES INCONTOURNABLES, 3 plats, pin + reveal au scroll ---------- */}
      <section ref={sigRef} className="relative bg-check-deep hairline hairline-b h-auto sm:h-[165vh]">
        <div className="static sm:sticky sm:top-0 h-auto sm:h-screen flex flex-col items-center justify-center overflow-hidden px-5 sm:px-8 py-16 sm:py-0">
          <div
            className="sig-glow pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(circle at 50% 45%, rgba(224,32,47,0.28), transparent 58%)" }}
            aria-hidden
          />
          <SectionHead
            eyebrow={t("home.signature.eyebrow")}
            title={<>{t("home.signature.titlePre")}<em>{t("home.signature.titleEm")}</em></>}
          />
          <div className="relative mt-10 sm:mt-14 grid grid-cols-3 gap-3 sm:gap-8 md:gap-12 max-w-5xl w-full">
            {SIGNATURE_DISHES.map((d) => {
              const name = t(`carte.dishes.${d.categoryId}.${d.dishKey}.name`);
              return (
                <Link key={d.dishKey} to="/carte" search={{ cat: d.categoryId }} className="text-center group">
                  <Arch src={d.img} alt={name} className="sig-dish-arch aspect-[3/4]" />
                  <h3 className="display mt-3 sm:mt-5 text-sm sm:text-2xl md:text-3xl text-[color:var(--cream)] group-hover:text-white leading-tight">
                    {name}
                  </h3>
                  <div className="mt-1 font-[family-name:var(--font-display)] font-medium text-[color:var(--sand)] tracking-[0.06em] text-[0.7rem] sm:text-base" dir="ltr">
                    {d.price}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- VOTRE ENVIE, 4 catégories ---------- */}
      <section className="py-24 sm:py-32 px-5 sm:px-8">
        <SectionHead
          eyebrow={t("home.cravings.eyebrow")}
          title={<>{t("home.cravings.titlePre")}<em>{t("home.cravings.titleEm")}</em></>}
        >
          <p>{t("home.cravings.subtitle")}</p>
        </SectionHead>
        <div className="mx-auto max-w-7xl mt-16 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14 sm:gap-10">
          {CRAVINGS.map((c) => {
            const title = t(`carte.categoryLabels.${c.key}`);
            return (
              <Link key={c.key} to="/carte" search={{ cat: c.key }} className="rise group relative block">
                <span
                  aria-hidden
                  className="pointer-events-none select-none absolute -top-9 -start-2 z-10 font-[family-name:var(--font-display)] font-bold text-7xl leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(247,235,221,0.45)]"
                >
                  {c.n}
                </span>
                <Arch src={c.img} alt={title} className="aspect-[3/4]" />
                <div className="mt-5 text-center">
                  <h3 className="display text-2xl sm:text-3xl text-[color:var(--cream)] group-hover:text-white transition-colors">
                    {title}
                  </h3>
                  <div className="mt-2 inline-flex items-center gap-1 font-[family-name:var(--font-label)] font-medium text-[color:var(--sand)] group-hover:text-white tracking-[0.18em] text-xs uppercase transition-colors">
                    {t("common.discover")} <span aria-hidden className="rtl:rotate-180">→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="text-center mt-16">
          <Link to="/carte" className="btn btn-outline">{t("common.seeFullMenu")}</Link>
        </div>
      </section>

      {/* ---------- OPEN WINGS (the red poster) ---------- */}
      <section className="bg-red py-24 sm:py-28 px-5 sm:px-8 text-white">
        <div className="mx-auto max-w-6xl grid md:grid-cols-[1fr_1.1fr] gap-14 md:gap-20 items-center">
          <div className="rise">
            <Arch src={openWings} alt={t("home.openWings.imageAlt")} className="aspect-[4/5] max-w-sm mx-auto !border-white" />
          </div>
          <div className="rise">
            <div className="eyebrow !text-white/85">{t("home.openWings.eyebrow")}</div>
            <h2 className="display mt-4 text-6xl sm:text-7xl text-white">
              {t("home.openWings.title1")}<br />
              <em className="!text-[color:var(--cream)]">{t("home.openWings.title2")}</em>
            </h2>
            <div className="mt-6 h-px w-24 bg-white/60" />
            <p className="mt-6 text-lg text-white/90 max-w-lg">{t("home.openWings.text")}</p>
            <ul className="mt-8 grid sm:grid-cols-3 gap-4 max-w-xl">
              {(t("home.openWings.facts", { returnObjects: true }) as { k: string; v: string }[]).map((f) => (
                <li key={f.k} className="border border-white/40 px-4 py-3">
                  <div className="font-[family-name:var(--font-label)] font-medium text-[0.62rem] uppercase tracking-[0.22em] text-white/75">{f.k}</div>
                  <div className="mt-1 font-[family-name:var(--font-display)] font-semibold text-xl uppercase" dir="auto">{f.v}</div>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={BUSINESS.phoneHref} className="btn btn-cream">{t("home.openWings.ctaCall")} <span dir="ltr">{BUSINESS.phone}</span></a>
              <a href={BUSINESS.instagramUrl} target="_blank" rel="noreferrer" className="btn btn-outline !border-white !text-white">
                {t("home.openWings.ctaFollow")}
              </a>
            </div>
            <p className="mt-6 text-sm text-white/75">{t("home.openWings.note")}</p>
          </div>
        </div>
      </section>

      {/* ---------- REVIEWS (cream) ---------- */}
      <section className="py-24 sm:py-32 bg-[color:var(--paper)] text-[color:var(--ink)]">
        <div className="text-center px-5">
          <div className="eyebrow !text-[color:var(--red)]">{t("home.reviews.eyebrow")}</div>
          <h2 className="display mt-4 text-5xl sm:text-7xl text-[color:var(--ink)]">
            <span dir="ltr">{BUSINESS.rating}<span className="text-[color:var(--red)]">/5</span></span>{" "}
            <em className="!text-[color:var(--red)]">{t("home.reviews.suffix", { count: Number(BUSINESS.reviewCount) })}</em>
          </h2>
          <Ornament className="mt-6" light />
          <p className="mt-6 text-[color:var(--ink)]/70 max-w-lg mx-auto">{t("home.reviews.subtitle")}</p>
          <a href={BUSINESS.googleReviewUrl} target="_blank" rel="noreferrer" className="btn btn-outline-red mt-8">
            {t("common.reviewButton")}
          </a>
        </div>
        <div className="mt-16 space-y-6">
          <div className="reviews-row">
            <div className="reviews-track">
              {rowA.concat(rowA).map((r, i) => <ReviewCard key={`a-${i}`} {...r} />)}
            </div>
          </div>
          <div className="reviews-row">
            <div className="reviews-track rev">
              {rowB.concat(rowB).map((r, i) => <ReviewCard key={`b-${i}`} {...r} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- ADDRESS + MAP ---------- */}
      <section className="find bg-check-deep">
        <div className="shead">
          <span className="eyebrow">{t("home.find.eyebrow")}</span>
          <h2>{t("home.find.titlePre")}<em>{t("home.find.titleEm")}</em></h2>
          <Ornament className="mt-6" />
        </div>
        <div className="find-in">
          <div className="find-map">
            <span className="pin"><i />Route 961 · Gambetta</span>
            <iframe title={t("home.find.mapTitle")} src={BUSINESS.mapEmbed} loading="lazy" />
          </div>
          <div className="find-card">
            <span className="eyebrow">{t("home.find.cardEyebrow")}</span>
            <h2>{t("home.find.cardTitle1")}<br /><em>{t("home.find.cardTitle2")}</em></h2>
            <span className="find-badge"><b>M</b>{t("common.metro")}</span>
            <div className="find-rows">
              <div className="find-row"><span className="k">{t("labels.address")}</span><span className="v"><bdi>{BUSINESS.address}</bdi></span></div>
              <div className="find-row"><span className="k">{t("labels.hours")}</span><span className="v"><HoursTable /></span></div>
              <div className="find-row"><span className="k">{t("labels.phone")}</span><span className="v"><a href={BUSINESS.phoneHref} dir="ltr">{BUSINESS.phone}</a></span></div>
              <div className="find-row"><span className="k">{t("labels.delivery")}</span><span className="v"><a href={BUSINESS.deliveryUrl} target="_blank" rel="noreferrer">Deliveroo</a></span></div>
            </div>
            <a className="btn btn-red" href={BUSINESS.directionsUrl} target="_blank" rel="noreferrer">
              {t("common.itinerary")} <span aria-hidden className="rtl:rotate-180">→</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
