import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES, setLanguage, type Lang } from "@/i18n";
import { HOURS, WEEK_ORDER, fmtDay, fmtTime, openState, parisNow, type OpenState } from "@/lib/hours";

export const BUSINESS = {
  name: "Route 961",
  tagline: "Street food libanaise",
  address: "40 place de la Nouvelle Aventure, 59000 Lille",
  addressShort: "40 pl. Nouvelle Aventure",
  phone: "03 63 66 23 22",
  phoneHref: "tel:+33363662322",
  instagram: "@route961.fr",
  instagramUrl: "https://www.instagram.com/route961.fr/",
  // The restaurant's own link in bio (Instagram), checked 2026-12-10.
  deliveryUrl: "https://deliveroo.fr/fr/menu/lille/lille-gambetta/ladonis",
  rating: "4,9",
  reviewCount: "110",
  lat: 50.6256925,
  lng: 3.049197,
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Route%20961%20Lille&query_place_id=ChIJ99maFSrVwkcRHugljSu8KIY",
  googleReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJ99maFSrVwkcRHugljSu8KIY",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Route%20961%20Lille&destination_place_id=ChIJ99maFSrVwkcRHugljSu8KIY",
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=3.04420%2C50.62420%2C3.05420%2C50.62720&layer=mapnik&marker=50.6256925%2C3.049197",
};

/* ---------- Wordmark: ROUTE ’961 / Destination liban ---------- */
export function Wordmark({ className = "", tag = true }: { className?: string; tag?: boolean }) {
  return (
    <span className={`wordmark ${className}`} translate="no">
      <span className="wm-row">
        <span className="wm-route">Route</span>
        <span className="wm-961">’961</span>
      </span>
      {tag ? <span className="wm-tag">Destination liban</span> : null}
    </span>
  );
}

/* ---------- Cedar (the flag's tree) used inside the ornament ---------- */
export function Cedar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" className={className} aria-hidden fill="currentColor">
      <path d="M12 1.5l3.2 4.3h-1.7l4.1 4.6h-2.9l5.3 5.6H13v6.5h-2v-6.5H4l5.3-5.6H6.4l4.1-4.6H8.8z" />
    </svg>
  );
}

/* ---------- Eyebrow + title block ---------- */
export function SectionHead({
  eyebrow,
  title,
  align = "center",
  light = false,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  align?: "center" | "start";
  light?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}>
      <div className={`eyebrow ${light ? "!text-[color:var(--red)]" : ""}`}>{eyebrow}</div>
      <h2 className={`display mt-4 text-4xl sm:text-5xl md:text-6xl ${light ? "text-[color:var(--ink)]" : "text-[color:var(--cream)]"}`}>
        {title}
      </h2>
      <Ornament className={`mt-6 ${align === "start" ? "justify-start" : ""}`} light={light} />
      {children ? (
        <div className={`mt-6 ${light ? "text-[color:var(--ink)]/75" : "text-[color:var(--cream)]/80"}`}>{children}</div>
      ) : null}
    </div>
  );
}

export function Ornament({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <div className={`ornament ${light ? "on-light" : ""} ${className}`}>
      <Cedar />
    </div>
  );
}

/* ---------- Arch frame ---------- */
export function Arch({
  src,
  alt,
  className = "",
  thin = false,
  eager = false,
  children,
}: {
  src?: string;
  alt?: string;
  className?: string;
  thin?: boolean;
  eager?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`${thin ? "arch-thin" : "arch"} ${className}`}>
      {src ? <img src={src} alt={alt ?? ""} loading={eager ? "eager" : "lazy"} decoding="async" /> : null}
      {children}
    </div>
  );
}

/* ---------- Ticker ---------- */
export function Ticker() {
  const { t } = useTranslation();
  const items = t("ticker", { returnObjects: true }) as string[];
  const row = items.flatMap((item, i) => [
    <span key={`t-${i}`} dir="auto">{item}</span>,
    <span key={`s-${i}`} aria-hidden className="text-white/70">✦</span>,
  ]);
  return (
    <div className="ticker" aria-hidden>
      <div className="ticker-track">
        {row}
        {row}
      </div>
    </div>
  );
}

/* ---------- Live open / closed status (Europe/Paris) ---------- */
export function useOpenState(): OpenState | null {
  // Computed after mount only, so the server render and the first client render match.
  const [state, setState] = useState<OpenState | null>(null);
  useEffect(() => {
    const tick = () => setState(openState(parisNow()));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return state;
}

export function OpenStatus({ className = "" }: { className?: string }) {
  const { t, i18n } = useTranslation();
  const state = useOpenState();
  const lang = i18n.language;
  if (!state) {
    return (
      <span className={`status-pill ${className}`}>
        <i />
        {t("status.hours")}
      </span>
    );
  }
  let label: string;
  if (state.open) {
    label = t("status.openUntil", { time: fmtTime(state.until, lang) });
  } else if (state.daysAhead === 0) {
    label = t("status.closedOpensAt", { time: fmtTime(state.nextAt, lang) });
  } else if (state.daysAhead === 1) {
    label = t("status.closedOpensTomorrow", { time: fmtTime(state.nextAt, lang) });
  } else {
    label = t("status.closedOpensDay", {
      day: t(`days.${state.nextDay}`),
      time: fmtTime(state.nextAt, lang),
    });
  }
  return (
    <span className={`status-pill ${state.open ? "open" : "closed"} ${className}`} role="status">
      <i />
      {label}
    </span>
  );
}

/* ---------- Week hours table, today highlighted ---------- */
export function HoursTable() {
  const { t, i18n } = useTranslation();
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => setToday(parisNow().day), []);
  return (
    <span className="hours-table">
      {WEEK_ORDER.map((d) => (
        <span key={d} className="contents">
          <span className={`capitalize ${today === d ? "today" : "text-[color:var(--cream)]/70"}`}>{t(`days.${d}`)}</span>
          <span className={today === d ? "today" : ""} dir="ltr">
            {HOURS[d].length ? fmtDay(d, i18n.language) : t("status.closedAllDay")}
          </span>
        </span>
      ))}
    </span>
  );
}

/* ---------- Language switcher ---------- */
const LANGUAGE_LABELS: Record<Lang, string> = { fr: "FR", en: "EN", ar: "عربي" };

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { i18n, t } = useTranslation();
  const current = i18n.language as Lang;
  return (
    <div
      className={`flex items-center gap-1 font-[family-name:var(--font-label)] font-medium text-[0.72rem] tracking-[0.12em] ${className}`}
      role="group"
      aria-label={t("nav.language")}
    >
      {SUPPORTED_LANGUAGES.map((lang, i) => (
        <span key={lang} className="flex items-center gap-1">
          {i > 0 ? <span className="text-[color:var(--cream)]/30" aria-hidden>·</span> : null}
          <button
            type="button"
            onClick={() => setLanguage(lang)}
            aria-pressed={current === lang}
            lang={lang}
            className={
              current === lang
                ? "text-white underline decoration-[color:var(--red-bright)] decoration-2 underline-offset-[6px] px-1"
                : "text-[color:var(--cream)]/60 hover:text-white transition-colors px-1"
            }
          >
            {LANGUAGE_LABELS[lang]}
          </button>
        </span>
      ))}
    </div>
  );
}

/* ---------- Nav ---------- */
export function Nav() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const linkCls =
    "font-[family-name:var(--font-label)] font-medium text-[0.74rem] uppercase tracking-[0.28em] text-[color:var(--cream)] hover:text-white transition-colors";
  const activeProps = { className: "!text-white underline decoration-[color:var(--red-bright)] decoration-2 underline-offset-[10px]" };
  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-sm transition-colors ${
        scrolled ? "bg-[color:var(--wine-deep)]/90" : "bg-[color:var(--wine-deep)]/60"
      } hairline-b`}
    >
      <nav
        aria-label={t("nav.label")}
        className="mx-auto max-w-7xl px-5 sm:px-8 py-3.5 flex items-center justify-between gap-6"
      >
        <Link to="/" className="flex items-center group" aria-label={t("nav.backHome")}>
          <Wordmark className="text-[2.1rem] sm:text-[2.4rem]" />
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className={linkCls} activeOptions={{ exact: true }} activeProps={activeProps}>{t("nav.home")}</Link>
          <Link to="/carte" className={linkCls} activeProps={activeProps}>{t("nav.menu")}</Link>
          <Link to="/infos" className={linkCls} activeProps={activeProps}>{t("nav.infos")}</Link>
          <LanguageSwitcher />
          <a href={BUSINESS.deliveryUrl} target="_blank" rel="noreferrer" className="btn btn-red !min-h-0 !py-2.5 !px-4 !text-[0.68rem]">
            {t("nav.order")}
          </a>
        </div>
        <div className="md:hidden flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            className="text-[color:var(--cream)] p-2 -me-2"
            aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <>
                  <path d="M4 7h16" strokeLinecap="round" />
                  <path d="M4 12h16" strokeLinecap="round" />
                  <path d="M4 17h16" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>
      {open ? (
        <div className="md:hidden hairline bg-[color:var(--wine-deep)]">
          <div className="mx-auto max-w-7xl px-5 py-6 flex flex-col gap-5">
            <Link to="/" className={linkCls} onClick={() => setOpen(false)}>{t("nav.home")}</Link>
            <Link to="/carte" className={linkCls} onClick={() => setOpen(false)}>{t("nav.menu")}</Link>
            <Link to="/infos" className={linkCls} onClick={() => setOpen(false)}>{t("nav.infos")}</Link>
            <a href={BUSINESS.deliveryUrl} target="_blank" rel="noreferrer" className="btn btn-red self-start">{t("nav.order")}</a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-check-deep hairline text-[color:var(--cream)]/80">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Wordmark className="text-[3rem]" />
          <p className="mt-6 max-w-sm text-[color:var(--cream)]/70">{t("footer.description")}</p>
          <Ornament className="mt-6 justify-start" />
        </div>
        <div>
          <div className="eyebrow">{t("footer.address")}</div>
          <p className="mt-4"><bdi>{BUSINESS.address}</bdi></p>
          <p className="mt-1 text-[color:var(--cream)]/60">{t("common.metro")}</p>
          <div className="mt-4"><OpenStatus /></div>
        </div>
        <div>
          <div className="eyebrow">{t("footer.contact")}</div>
          <p className="mt-4">
            <a href={BUSINESS.phoneHref} className="hover:text-white" dir="ltr">{BUSINESS.phone}</a>
          </p>
          <p className="mt-1">
            <a href={BUSINESS.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white" dir="ltr">
              Instagram {BUSINESS.instagram}
            </a>
          </p>
          <p className="mt-1">
            <a href={BUSINESS.deliveryUrl} target="_blank" rel="noreferrer" className="hover:text-white">
              {t("footer.delivery")}
            </a>
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-6 hairline flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[color:var(--cream)]/50 font-[family-name:var(--font-label)] uppercase tracking-[0.25em]">
        <span>© {new Date().getFullYear()} Route 961</span>
        <span>{t("footer.location")}</span>
      </div>
    </footer>
  );
}

/* ---------- Reveal on scroll ---------- */
export function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    const observeNew = () => el.querySelectorAll(".rise:not(.in)").forEach((n) => io.observe(n));
    observeNew();
    // Category switches mount new .rise nodes after this effect ran once: watch for them too.
    const mo = new MutationObserver(observeNew);
    mo.observe(el, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return ref;
}

/* ---------- Star rating ---------- */
export function Stars({ value = 5, className = "" }: { value?: number; className?: string }) {
  const { t } = useTranslation();
  return (
    <span role="img" aria-label={t("common.stars", { count: value })} className={`tracking-[0.15em] ${className}`}>
      {"★".repeat(value)}
    </span>
  );
}
