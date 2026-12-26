import { useTranslation } from "react-i18next";
import { translation } from "@/lib/carte";
import type { Text } from "@/lib/carte-schema";

/** A text of the menu in the visitor's language. Until it is translated, the French one, marked as French. */
export function MenuText({ text }: { text: Text }) {
  const { i18n } = useTranslation();
  const own = translation(text, i18n.language);
  return own === undefined ? (
    <span lang="fr" dir="ltr">
      {text.fr}
    </span>
  ) : (
    own
  );
}
