import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Nav, Ticker } from "@/components/brand";
import i18n, { syncDocumentLanguage, useDetectedLanguage } from "@/i18n";
import { SITE_URL } from "@/lib/site";

function NotFoundComponent() {
  const { t } = useTranslation();
  useDetectedLanguage();
  return (
    <div className="min-h-screen bg-check-deep flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <div className="eyebrow">{t("notFound.eyebrow")}</div>
        <h1 className="display text-8xl mt-4 text-[color:var(--cream)]">{t("notFound.title")}</h1>
        <p className="mt-4 text-[color:var(--cream)]/70">
          {t("notFound.text")}
        </p>
        <Link to="/" className="btn btn-red mt-8 inline-flex">{t("notFound.cta")}</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const { t } = useTranslation();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="min-h-screen bg-check-deep flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <div className="eyebrow">{t("errorPage.eyebrow")}</div>
        <h1 className="display text-4xl mt-4 text-[color:var(--cream)]">{t("errorPage.title")}</h1>
        <p className="mt-4 text-[color:var(--cream)]/70">
          {t("errorPage.text")}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="btn btn-red"
          >
            {t("errorPage.retry")}
          </button>
          <a href="/" className="btn btn-outline">{t("errorPage.home")}</a>
        </div>
      </div>
    </div>
  );
}

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Route 961",
  description: "Street food libanaise à Lille : shawarma, shish taouk, burgers, wings et falafels, sauce signature faite maison.",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og-image.jpg`,
  logo: `${SITE_URL}/icon-512.png`,
  servesCuisine: ["Libanaise", "Street food", "Burgers", "Wings"],
  priceRange: "€",
  telephone: "+33363662322",
  hasMenu: `${SITE_URL}/carte`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "40 place de la Nouvelle Aventure",
    postalCode: "59000",
    addressLocality: "Lille",
    addressCountry: "FR",
  },
  geo: { "@type": "GeoCoordinates", latitude: 50.6256925, longitude: 3.049197 },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Monday", opens: "19:00", closes: "22:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "12:00", closes: "15:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "19:00", closes: "23:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "12:00", closes: "15:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "19:00", closes: "22:30" },
  ],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "110", bestRating: "5" },
  sameAs: ["https://www.instagram.com/route961.fr/"],
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#370b0e" },
      { name: "google", content: "notranslate" },
      { title: "Route 961, street food libanaise à Lille Gambetta" },
      { name: "description", content: "Shawarma, shish taouk, burgers, wings et falafels, avec une sauce signature faite maison. 40 place de la Nouvelle Aventure, à deux pas du métro Gambetta." },
      { name: "author", content: "Route 961" },
      { property: "og:site_name", content: "Route 961" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_FR" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
      { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/icon-512.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(JSON_LD) }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" dir="ltr" translate="no" className="notranslate">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

/** One thin line, not a footer: the law asks for the legal notice to be one tap away from every page. */
function SiteFoot() {
  const { t } = useTranslation();
  return (
    <footer className="site-foot px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <span>© Route 961</span>
        <Link to="/mentions-legales">{t("legal.link")}</Link>
      </div>
    </footer>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    const onChange = (lng: string) => syncDocumentLanguage(lng);
    i18n.on("languageChanged", onChange);
    syncDocumentLanguage(i18n.language);
    return () => {
      i18n.off("languageChanged", onChange);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Ticker />
      <Nav />
      <main>
        <Outlet />
      </main>
      <SiteFoot />
    </QueryClientProvider>
  );
}
