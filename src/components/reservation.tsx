import { useEffect } from "react";
import { useTranslation } from "react-i18next";

/** Booking platform (Locabey): the form is loaded by embed.js into this section, in the visitor's language. */
const RESERVATIONS = "https://locabey.com";

export function ReservationSection() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : i18n.language?.startsWith("en") ? "en" : "fr";

  useEffect(() => {
    const src = `${RESERVATIONS}/embed.js`;
    // embed.js renders every [data-resa] on load: re-add it when the language changes.
    document.querySelector(`script[src="${src}"]`)?.remove();
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    document.body.appendChild(script);
  }, [lang]);

  return (
    <section id="reserver" className="has-wm py-14 sm:py-20 px-5 sm:px-8 scroll-mt-20">
      <div className="mx-auto max-w-3xl">
        <div className="eyebrow text-center">{t("home.reserve.eyebrow")}</div>
        <h2 className="display mt-4 text-center text-5xl sm:text-6xl">{t("home.reserve.title")}</h2>
        <p className="mt-4 text-center text-lg opacity-90">{t("home.reserve.text")}</p>
        <div className="mt-10 rounded-[1.5rem] bg-[color:var(--cream)] p-3 sm:p-6">
          <div
            key={lang}
            data-resa="route961"
            data-lang={lang}
            data-accent="#c1121f"
            data-bg="#f7ebdd"
            data-fg="#1a1012"
            data-radius="10"
          />
        </div>
      </div>
    </section>
  );
}
