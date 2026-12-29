# Route 961 — site web

Street food libanaise, 40 place de la Nouvelle Aventure, 59000 Lille (métro Gambetta).

Built in the MAGIE structure of the restaurant blueprint (arches, ornament under headings,
pinned signature trio, roman numerals, reviews marquee, arch map, Instagram grid, FAQ),
restyled with Route 961's own identity: burgundy shopfront, logo red, poster cream,
Oswald (the "ROUTE" wordmark), Outfit ("Destination liban") and Yellowtail (the posters' brush script).

## Pages
- `/` accueil · `/carte` la carte · `/infos` infos pratiques · `/sitemap.xml`
- Languages: FR (default) · EN · AR (right to left), saved in localStorage `r961-lang`.

## Lancer en local
Il faut Node.js 20 ou plus récent.

```sh
npm install
npm run local
```
Ouvre http://127.0.0.1:8787 et laisse le terminal ouvert pendant que tu navigues. C'est le build de production, servi par le moteur Cloudflare Workers en local (wrangler).

Pour modifier le code avec rechargement automatique : `npm run dev` puis http://localhost:3000 (ou le port affiché).

## Mettre en ligne (Cloudflare)
`npm run deploy` (build puis `wrangler deploy`, demande une connexion au compte Cloudflare). Pas encore fait.

## Stack
TanStack Start, React 19, Tailwind CSS v4, react-i18next, GSAP. Built for Cloudflare Workers
(`wrangler.jsonc` name `route961`).

## La carte
Elle est dans `content/carte.json`. Le restaurateur la modifie dans Locabey Editor, https://editor.locabey.com (repo `HadyCloud/locabey-editor`, qui définit le format) : chaque publication est un commit ici.
- L'éditeur n'écrit que ce fichier et `public/carte-photos/` : les photos envoyées, et `version.json`, qui lui dit qu'une publication est en ligne.
- On peut aussi modifier le fichier à la main : l'éditeur repart de ce qui est sur GitHub. Prix en centimes ; sans prix, le site affiche « Prix en boutique ».
- `src/lib/carte-schema.ts` vérifie le fichier pendant le build : s'il n'est pas valide, le build s'arrête et le site en ligne ne change pas.
- Un texte sans traduction à jour s'affiche en français. Les plats masqués et les rubriques vides ne s'affichent pas.
- Les allergènes d'un plat s'affichent en icônes sous sa description, avec leurs noms en bas de la carte. Icônes et noms sont dans `src/lib/allergens.ts`, le même fichier que dans l'éditeur.
- `content/carte-pdf.css` est le style de la carte que le restaurateur imprime depuis l'éditeur. Le site ne s'en sert pas.
- Le prix des soirées Open Wings vient du plat `open-wings`, sur la carte comme sur l'accueil.

## Content
- Facts, photos and reviews come from the restaurant's own Instagram (@route961.fr) and Google profile.
- Everything still to validate with the owner is listed in `docs/CONTENT_TO_CONFIRM.md`.
