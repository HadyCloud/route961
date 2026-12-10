import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTranslation } from "react-i18next";
import { Arch, Ornament, SectionHead, Stars, BUSINESS, OpenStatus, HoursTable, Wordmark, useReveal } from "@/components/brand";
import { REVIEWS } from "@/data/reviews";
import { SITE_URL } from "@/lib/site";
import { useDetectedLanguage } from "@/i18n";
import heroBurger from "@/assets/img/hero-burger.webp";
import heroWrap from "@/assets/img/hero-wrap.webp";
import heroWings from "@/assets/img/hero-wings.webp";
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
  { n: "01", img: cravSandwichs, key: "sandwichs" },
  { n: "02", img: cravBurgers, key: "burgers" },
  { n: "03", img: cravWings, key: "wings" },
  { n: "04", img: cravFalafel, key: "falafel" },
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

/* Hero on scroll: the photo shrinks into a rounded card and drifts down,
   the wordmark splits apart and the content lifts away. */
function useHeroScroll() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      const rtl = document.documentElement.dir === "rtl";
      tl.fromTo(el.querySelector(".hero-media"),
        { clipPath: "inset(0% 0% 0% 0% round 0px)" },
        { clipPath: "inset(6% 4% 10% 4% round 36px)" }, 0)
        .to(el.querySelector("[data-hero-img]"), { yPercent: 16, scale: 1.12 }, 0)
        .to(el.querySelector("[data-hero-wm]"), { xPercent: rtl ? 22 : -22 }, 0)
        .to(el.querySelector(".wm-route"), { xPercent: -18 }, 0)
        .to(el.querySelector(".wm-961"), { xPercent: 18 }, 0)
        .to(el.querySelector("[data-hero-content]"), { yPercent: -18, opacity: 0, scale: 0.94 }, 0)
        .to(el.querySelector("[data-hero-status]"), { opacity: 0, y: 30, duration: 0.3 }, 0);
    });
    return () => mm.revert();
  }, []);
  return ref;
}

function ReviewCard({ name, body, lang }: { name: string; body: string; lang: string }) {
  return (
    <figure className="w-[260px] sm:w-[380px] shrink-0 rounded-[24px] bg-white border border-[color:var(--ink)]/10 p-6 sm:p-7 shadow-[0_14px_30px_-22px_rgba(26,16,18,0.45)]" dir="auto">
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
  const heroRef = useHeroScroll();
  const half = Math.ceil(REVIEWS.length / 2);
  const rowA = REVIEWS.slice(0, half);
  const rowB = REVIEWS.slice(half);

  return (
    <div ref={ref} className="bg-check">
      {/* ---------- HERO ---------- */}
      <section ref={heroRef} className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <div className="hero-media">
          <div data-hero-img className="absolute inset-0">
            <HeroSlides />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--wine-deep)]/85 via-[color:var(--wine-deep)]/55 to-[color:var(--wine-deep)]/92" />
          <div className="hero-watermark" aria-hidden translate="no"><span data-hero-wm className="inline-block">961</span></div>
        </div>

        <div data-hero-content className="relative z-10 text-center px-6 max-w-4xl py-16">
          <div className="hero-in eyebrow eyebrow-ruled" style={{ animationDelay: "80ms" }}>{t("home.hero.eyebrow")}</div>
          <h1 className="hero-in mt-7 flex justify-center" style={{ animationDelay: "200ms" }}>
            <span className="sr-only">Route 961, </span>
            <Wordmark className="text-[5.2rem] sm:text-[8rem] md:text-[9.5rem] !items-center" tag={false} />
          </h1>
          <div className="hero-in mt-4 font-[family-name:var(--font-script)] text-[2.1rem] sm:text-[2.8rem] text-[color:var(--sand)] leading-none" style={{ animationDelay: "340ms" }}>
            {t("home.hero.script")}
          </div>
          <div className="hero-in" style={{ animationDelay: "440ms" }}><Ornament className="mt-7" /></div>
          <div className="hero-in mt-10 flex flex-wrap gap-4 justify-center" style={{ animationDelay: "540ms" }}>
            <Link to="/carte" className="btn btn-red">{t("home.hero.ctaMenu")}</Link>
            <a href={BUSINESS.deliveryUrl} target="_blank" rel="noreferrer" className="btn btn-outline">{t("home.hero.ctaOrder")}</a>
          </div>
        </div>

        <div data-hero-status className="absolute bottom-7 sm:bottom-12 left-0 right-0 flex justify-center px-6">
          <OpenStatus />
        </div>
      </section>

      {/* ---------- LA MAISON ---------- */}
      <section className="py-14 sm:py-20 px-5 sm:px-8">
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
            <div className="relative max-w-md mx-auto">
              <Arch src={storyWraps} alt={t("home.maison.imageAlt")} className="aspect-[4/5]" />
              <div className="stamp -top-8 -end-4 sm:-end-10" aria-hidden translate="no">
                <svg viewBox="0 0 128 128">
                  <defs><path id="stamp-circle" d="M64,64 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" /></defs>
                  <text fill="currentColor" style={{ fontFamily: "var(--font-label)", fontWeight: 600, fontSize: 11.5, letterSpacing: "0.22em" }}>
                    <textPath href="#stamp-circle">ROUTE 961 • STREET FOOD • LILLE •</textPath>
                  </text>
                </svg>
                <b>961</b>
              </div>
            </div>
            {/* rating badge */}
            <div className="absolute -bottom-6 start-0 sm:start-6 z-[3] rounded-full bg-[color:var(--wine-deep)] border border-[color:var(--cream)] ps-4 pe-6 py-3 shadow-2xl">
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

      {/* ---------- VOTRE ENVIE, 4 catégories ---------- */}
      <section className="py-14 sm:py-20 px-5 sm:px-8">
        <SectionHead
          eyebrow={t("home.cravings.eyebrow")}
          title={<>{t("home.cravings.titlePre")}<em>{t("home.cravings.titleEm")}</em></>}
        />
        <div className="mx-auto max-w-7xl mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12 sm:gap-10">
          {CRAVINGS.map((c, i) => {
            const title = t(`carte.categoryLabels.${c.key}`);
            return (
              <Link key={c.key} to="/carte" search={{ cat: c.key }} className="rise group relative block">
                <div className={i % 2 ? "tilt-r" : "tilt-l"}>
                  <Arch src={c.img} alt={title} className="aspect-[3/4]">
                    <span aria-hidden className="num-tag">{c.n}<small>/0{CRAVINGS.length}</small></span>
                  </Arch>
                </div>
                <div className="mt-6 text-center">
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
        <div className="text-center mt-10">
          <Link to="/carte" className="btn btn-outline">{t("common.seeFullMenu")}</Link>
        </div>
      </section>

      {/* ---------- OPEN WINGS (the red poster) ---------- */}
      <section className="bg-red py-14 sm:py-20 px-5 sm:px-8 text-white">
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
                <li key={f.k} className="rounded-2xl border border-white/40 bg-white/[0.06] px-4 py-3">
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
      <section className="py-14 sm:py-20 bg-[color:var(--paper)] text-[color:var(--ink)]">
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
        <div className="mt-10 space-y-6">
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
