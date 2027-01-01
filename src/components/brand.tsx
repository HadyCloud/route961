import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES, setLanguage, type Lang } from "@/i18n";
import { HOURS, fmtDay, fmtTime, hourGroups, openState, parisNow, type OpenState } from "@/lib/hours";

export const BUSINESS = {
  name: "Route 961",
  tagline: "Street food libanaise",
  address: "40 place de la Nouvelle Aventure, 59000 Lille",
  street: "40 place de la Nouvelle Aventure",
  city: "59000 Lille",
  addressShort: "40 pl. Nouvelle Aventure",
  phone: "03 63 66 23 22",
  phoneHref: "tel:+33363662322",
  // Already shown by the booking form (Locabey).
  email: "route961@gmail.com" as string | null,
  /**
   * Page /mentions-legales. Sources: Annuaire des entreprises, BODACC and VIES, 2027-01-01, to be checked against a
   * recent Kbis. A field left null is hidden on the page.
   */
  legal: {
    company: "L'ADONIS",
    form: "SASU",
    capital: 1000,
    siret: "999 854 367 00011",
    rcs: "RCS Lille Métropole 999 854 367",
    vat: "FR06 999854367",
    publisher: "Rita Mhanna",
    /** Consumer mediator the restaurant has joined, required by law (Code de la consommation, L. 616-1). */
    mediator: null as { name: string; address: string; url: string } | null,
    host: {
      name: "Cloudflare, Inc.",
      address: "101 Townsend St., San Francisco, CA 94107, USA",
      phone: "+1 650 319 8930",
      phoneHref: "tel:+16503198930",
      url: "https://www.cloudflare.com",
    },
  },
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

/* ---------- Giant tilted ’961 behind a section (the Za'atar "ZA'" idea) ---------- */
export function Watermark({ pos = "end" }: { pos?: "start" | "end" }) {
  return (
    <span className={`wm961 ${pos === "start" ? "wm-start" : ""}`} aria-hidden translate="no">’961</span>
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
  eyebrow?: string;
  title: ReactNode;
  align?: "center" | "start";
  light?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}>
      {eyebrow ? <div className={`eyebrow ${light ? "!text-[color:var(--red)]" : ""}`}>{eyebrow}</div> : null}
      <h2 className={`display ${eyebrow ? "mt-4" : ""} text-4xl sm:text-5xl md:text-6xl ${light ? "text-[color:var(--ink)]" : "text-[color:var(--cream)]"}`}>
        {title}
      </h2>
      {children ? (
        <div className={`mt-6 ${light ? "text-[color:var(--ink)]/75" : "text-[color:var(--cream)]/80"}`}>{children}</div>
      ) : null}
    </div>
  );
}

/* ---------- Frame (rounded card; the name Arch is kept for the call sites) ---------- */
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
    <div className="ticker">
      <div className="ticker-marquee" aria-hidden>
        <div className="ticker-track">
          {row}
          {row}
        </div>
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
      {(() => {
        const [a, ...rest] = label.split(" · ");
        return rest.length ? (
          <span className="st-text"><span>{a}</span><span className="st-sep" aria-hidden> · </span><span>{rest.join(" · ")}</span></span>
        ) : (
          label
        );
      })()}
    </span>
  );
}

/* ---------- Small icons ---------- */
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function ScooterIcon() {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="6" cy="17" r="2.6" />
      <circle cx="18" cy="17" r="2.6" />
      <path d="M8.6 17h6.8l2-6.5H20" />
      <path d="M14 6h2.2l1.2 4.5" />
      <rect x="2.5" y="8" width="7" height="5.5" rx="1.2" />
    </svg>
  );
}

/* ---------- Find us: map + a clean info card ---------- */
export function FindUs({ eyebrow, titlePre, titleEm, tone = "deep", className = "" }: { eyebrow?: string; titlePre?: string; titleEm?: string; tone?: "deep" | "wine"; className?: string }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => setToday(parisNow().day), []);
  const dayLabel = (days: number[]) =>
    days.length > 1 ? `${t(`daysShort.${days[0]}`)}–${t(`daysShort.${days[days.length - 1]}`)}` : t(`daysShort.${days[0]}`);

  return (
    <section className={`find has-wm ${tone === "deep" ? "bg-check-deep" : "bg-check"} ${className}`}>
      <Watermark />
      {titlePre ? (
        <div className="shead">
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h2>{titlePre}<em>{titleEm}</em></h2>
        </div>
      ) : null}
      <div className="find-in">
        <div className="find-map">
          <span className="pin"><i />Route 961 · Gambetta</span>
          <iframe title={t("home.find.mapTitle")} src={BUSINESS.mapEmbed} loading="lazy" />
        </div>

        <div className="find-card">
          <div className="find-grid">
            <div className="find-item">
              <span className="find-k"><i />{t("labels.address")}</span>
              <address className="find-v not-italic">
                <bdi>{BUSINESS.street}</bdi><br /><bdi>{BUSINESS.city}</bdi>
              </address>
              <span className="find-metro"><b>M</b>{t("common.metro")}</span>
            </div>
            <div className="find-item">
              <span className="find-k"><i />{t("labels.phone")}</span>
              <a className="find-v" href={BUSINESS.phoneHref} dir="ltr">{BUSINESS.phone}</a>
            </div>
            <div className="find-item find-wide">
              <span className="find-k"><i />{t("labels.hours")}</span>
              <div className="find-hours">
                {hourGroups().map((g) => (
                  <div key={g.days.join("-")} className={`find-hrow ${today !== null && g.days.includes(today) ? "today" : ""}`}>
                    <span>{dayLabel(g.days)}</span>
                    {g.hours.length ? <span dir="ltr">{fmtDay(g.days[0], lang)}</span> : <em>{t("status.closedAllDay")}</em>}
                  </div>
                ))}
              </div>
            </div>
            <div className="find-item">
              <span className="find-k"><i />{t("labels.social")}</span>
              <a className="find-link" href={BUSINESS.instagramUrl} target="_blank" rel="noreferrer">
                <InstagramIcon /><span dir="ltr">{BUSINESS.instagram}</span>
              </a>
            </div>
            <div className="find-item">
              <span className="find-k"><i />{t("labels.delivery")}</span>
              <a className="find-link" href={BUSINESS.deliveryUrl} target="_blank" rel="noreferrer">
                <ScooterIcon /><span>Deliveroo</span>
              </a>
            </div>
          </div>

          <OpenStatus className="status-bar max-md:!hidden" />

          <div className="find-actions">
            <a className="btn btn-red" href={BUSINESS.directionsUrl} target="_blank" rel="noreferrer">
              {t("common.itinerary")} <span aria-hidden className="rtl:rotate-180">→</span>
            </a>
            <a className="find-more" href={BUSINESS.googleMapsUrl} target="_blank" rel="noreferrer">
              {t("labels.googleLink")} <span aria-hidden className="rtl:rotate-180">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Language switcher ---------- */
const LANGUAGE_LABELS: Record<Lang, string> = { fr: "FR", en: "EN", ar: "عربي" };

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { i18n, t } = useTranslation();
  const current = (SUPPORTED_LANGUAGES.includes(i18n.language as Lang) ? i18n.language : "fr") as Lang;
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <div ref={box} className={`lang ${className}`}>
      <button
        type="button"
        className="lang-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("nav.language")}
        onClick={() => setOpen((o) => !o)}
      >
        <span lang={current}>{LANGUAGE_LABELS[current]}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className={open ? "rotate-180" : ""}>
          <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open ? (
        <ul className="lang-list" role="listbox" aria-label={t("nav.language")}>
          {SUPPORTED_LANGUAGES.map((lang) => (
            <li key={lang} role="option" aria-selected={current === lang}>
              <button
                type="button"
                lang={lang}
                className={current === lang ? "on" : ""}
                onClick={() => {
                  setLanguage(lang);
                  setOpen(false);
                }}
              >
                {LANGUAGE_LABELS[lang]}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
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
        <Link to="/" className="flex items-center group shrink-0" aria-label={t("nav.backHome")}>
          <Wordmark className="text-[2.1rem] sm:text-[2.4rem]" />
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <OpenStatus className="nav-status max-lg:!hidden" />
          <Link to="/" className={linkCls} activeOptions={{ exact: true }} activeProps={activeProps}>{t("nav.home")}</Link>
          <Link to="/carte" className={linkCls} activeProps={activeProps}>{t("nav.menu")}</Link>
          <Link to="/infos" className={linkCls} activeProps={activeProps}>{t("nav.infos")}</Link>
          <LanguageSwitcher />
          <a href={BUSINESS.deliveryUrl} target="_blank" rel="noreferrer" className="btn btn-red !min-h-0 !py-2.5 !px-4 !text-[0.68rem]">
            {t("nav.order")}
          </a>
        </div>
        <div className="md:hidden flex items-center gap-2 ms-auto">
          <OpenStatus className="nav-status nav-status-inline" />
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
      <div className="hidden md:flex lg:hidden nav-status-row">
        <OpenStatus className="nav-status" />
      </div>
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
