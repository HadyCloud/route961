import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import type { ReactNode } from "react";
import { BUSINESS } from "@/components/brand";
import { SITE_URL } from "@/lib/site";
import { useDetectedLanguage } from "@/i18n";

const TITLE = "Mentions légales · Route 961";
const DESCRIPTION = "Éditeur, hébergeur, données personnelles et cookies du site de Route 961.";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/mentions-legales` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/mentions-legales` }],
  }),
  component: LegalPage,
});

const ltr = (text: string) => <bdi dir="ltr">{text}</bdi>;
const out = (href: string, text: string) => <a href={href} dir="ltr">{text}</a>;

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="legal-block scroll-mt-24">
      <h2 className="display text-2xl sm:text-3xl text-[color:var(--cream)]">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function Facts({ rows }: { rows: [label: string, value: ReactNode][] }) {
  return (
    <dl>
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const texts = (list: string[]) => list.filter(Boolean).map((text) => <p key={text}>{text}</p>);

/** Publisher, host and the visitor's data. Every fact comes from BUSINESS: a missing one shows as [FIELD]. */
function LegalPage() {
  useDetectedLanguage();
  const { t, i18n } = useTranslation();
  const l = (key: string) => t(`legal.${key}`);
  const list = (key: string) => t(`legal.${key}`, { returnObjects: true }) as string[];
  const dataFacts = t("legal.dataFacts", { returnObjects: true }) as { label: string; text: string }[];
  const [titlePre, titleEm] = l("title").split("*");
  const { legal, email } = BUSINESS;
  const { host, mediator } = legal;
  const capital = new Intl.NumberFormat(i18n.language === "fr" ? "fr-FR" : "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(legal.capital);

  return (
    <div className="bg-check px-5 sm:px-8 pt-10 sm:pt-14 pb-10 text-[color:var(--cream)]/90">
      <div className="mx-auto max-w-7xl">
        <h1 className="display mb-8 sm:mb-10 text-4xl sm:text-6xl text-[color:var(--cream)]">
          {titlePre}<em>{titleEm}</em>
        </h1>
        <Block id="editeur" title={l("publisher")}>
          <Facts
            rows={[
              [l("company"), <>{ltr(legal.company)}<br />{l("companyLine").replace("{form}", legal.form).replace("{capital}", capital)}</>],
              [l("seat"), <>{ltr(BUSINESS.street)}<br />{ltr(BUSINESS.city)}</>],
              [l("siret"), ltr(legal.siret)],
              [l("register"), ltr(legal.rcs)],
              [l("vat"), ltr(legal.vat)],
              [l("director"), l("directorRole").replace("{name}", legal.publisher)],
              [l("phone"), out(BUSINESS.phoneHref, BUSINESS.phone)],
              [l("email"), email ? out(`mailto:${email}`, email) : ltr("[EMAIL]")],
            ]}
          />
        </Block>
        <Block id="hebergeur" title={l("host")}>
          <Facts
            rows={[
              [l("hostName"), ltr(host.name)],
              [l("address"), ltr(host.address)],
              [l("phone"), out(host.phoneHref, host.phone)],
              [l("website"), out(host.url, host.url.replace("https://", ""))],
            ]}
          />
        </Block>
        <Block id="propriete" title={l("ip")}>{texts(list("ipTexts"))}</Block>
        <Block id="donnees" title={l("data")}>
          {texts([l("dataIntro")])}
          <Facts rows={dataFacts.map(({ label, text }) => [label, text])} />
          {texts(list("dataTexts"))}
        </Block>
        <Block id="cookies" title={l("cookies")}>{texts(list("cookiesTexts"))}</Block>
        <Block id="avis-clients" title={l("reviews")}>{texts([l("reviewsText")])}</Block>
        <Block id="mediation" title={l("mediation")}>
          {texts([l("mediationText")])}
          <Facts
            rows={[
              [
                l("mediator"),
                mediator ? (
                  <>{ltr(mediator.name)}<br />{ltr(mediator.address)}<br />{out(mediator.url, mediator.url.replace("https://", ""))}</>
                ) : (
                  ltr("[MEDIATEUR]")
                ),
              ],
            ]}
          />
          {texts([l("prevail")])}
        </Block>
      </div>
    </div>
  );
}
